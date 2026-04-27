package persistence

import (
	"context"
	"fmt"
	"strings"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/hrn-tmy/chocoball-counter/internal/domain/repository"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type recordRepository struct {
	db *pgxpool.Pool
}

func NewRecordRepository(db *pgxpool.Pool) *recordRepository {
	return &recordRepository{db: db}
}

const recordSelectBase = `
SELECT
    r.id,
    r.nickname_id, n.name,
    r.flavor_id,   fl.name,
    r.angel::text,
    r.eaten_at::text
FROM records r
JOIN nicknames n  ON r.nickname_id = n.id
JOIN flavors   fl ON r.flavor_id   = fl.id`

func (r *recordRepository) List(ctx context.Context, filter repository.RecordFilter) ([]*entity.Record, int, error) {
	where, args := buildWhere(filter)

	countQuery := "SELECT COUNT(*) FROM records r" + where
	var total int
	if err := r.db.QueryRow(ctx, countQuery, args...).Scan(&total); err != nil {
		return nil, 0, fmt.Errorf("records count: %w", err)
	}

	i := len(args) + 1
	listQuery := recordSelectBase + where +
		" ORDER BY r.eaten_at DESC, r.id DESC" +
		fmt.Sprintf(" LIMIT $%d OFFSET $%d", i, i+1)
	args = append(args, filter.PerPage, (filter.Page-1)*filter.PerPage)

	rows, err := r.db.Query(ctx, listQuery, args...)
	if err != nil {
		return nil, 0, fmt.Errorf("records list: %w", err)
	}
	defer rows.Close()

	records, err := scanRecords(rows)
	if err != nil {
		return nil, 0, err
	}
	return records, total, nil
}

func (r *recordRepository) GetByID(ctx context.Context, id int) (*entity.Record, error) {
	row := r.db.QueryRow(ctx, recordSelectBase+" WHERE r.id = $1", id)
	rec, err := scanRecord(row)
	if err != nil {
		return nil, fmt.Errorf("records getByID: %w", err)
	}
	return rec, nil
}

func (r *recordRepository) Create(ctx context.Context, nicknameID, flavorID int, angel entity.Angel, eatenAt string) (*entity.Record, error) {
	var id int
	err := r.db.QueryRow(ctx,
		`INSERT INTO records (nickname_id, flavor_id, angel, eaten_at) VALUES ($1, $2, $3::angel_type, $4) RETURNING id`,
		nicknameID, flavorID, string(angel), eatenAt,
	).Scan(&id)
	if err != nil {
		return nil, fmt.Errorf("records insert: %w", err)
	}
	return r.GetByID(ctx, id)
}

func (r *recordRepository) Update(ctx context.Context, id, nicknameID, flavorID int, angel entity.Angel, eatenAt string) (*entity.Record, error) {
	_, err := r.db.Exec(ctx,
		`UPDATE records SET nickname_id=$2, flavor_id=$3, angel=$4::angel_type, eaten_at=$5, updated_at=NOW() WHERE id=$1`,
		id, nicknameID, flavorID, string(angel), eatenAt,
	)
	if err != nil {
		return nil, fmt.Errorf("records update: %w", err)
	}
	return r.GetByID(ctx, id)
}

func (r *recordRepository) Delete(ctx context.Context, id int) error {
	tag, err := r.db.Exec(ctx, `DELETE FROM records WHERE id=$1`, id)
	if err != nil {
		return fmt.Errorf("records delete: %w", err)
	}
	if tag.RowsAffected() == 0 {
		return repository.ErrNotFound
	}
	return nil
}

func (r *recordRepository) GetSummary(ctx context.Context) (*entity.Summary, error) {
	row := r.db.QueryRow(ctx, `
		SELECT
		    COUNT(*),
		    COUNT(*) FILTER (WHERE angel = '金'),
		    COUNT(*) FILTER (WHERE angel = '銀')
		FROM records`)

	s := &entity.Summary{SilverTarget: 5}
	if err := row.Scan(&s.Total, &s.GoldCount, &s.SilverCount); err != nil {
		return nil, fmt.Errorf("records summary: %w", err)
	}
	return s, nil
}

func buildWhere(f repository.RecordFilter) (string, []any) {
	var clauses []string
	var args []any
	i := 1

	if f.DateFrom != "" {
		clauses = append(clauses, fmt.Sprintf("r.eaten_at >= $%d", i))
		args = append(args, f.DateFrom)
		i++
	}
	if f.DateTo != "" {
		clauses = append(clauses, fmt.Sprintf("r.eaten_at <= $%d", i))
		args = append(args, f.DateTo)
		i++
	}
	if len(f.NicknameIDs) > 0 {
		placeholders := makePlaceholders(i, len(f.NicknameIDs))
		clauses = append(clauses, "r.nickname_id IN ("+strings.Join(placeholders, ",")+")")
		for _, id := range f.NicknameIDs {
			args = append(args, id)
			i++
		}
	}
	if len(f.FlavorIDs) > 0 {
		placeholders := makePlaceholders(i, len(f.FlavorIDs))
		clauses = append(clauses, "r.flavor_id IN ("+strings.Join(placeholders, ",")+")")
		for _, id := range f.FlavorIDs {
			args = append(args, id)
			i++
		}
	}
	if len(f.Angels) > 0 {
		placeholders := makePlaceholders(i, len(f.Angels))
		clauses = append(clauses, "r.angel::text IN ("+strings.Join(placeholders, ",")+")")
		for _, a := range f.Angels {
			args = append(args, string(a))
			i++
		}
	}

	if len(clauses) == 0 {
		return "", args
	}
	return " WHERE " + strings.Join(clauses, " AND "), args
}

func makePlaceholders(start, count int) []string {
	ps := make([]string, count)
	for i := range ps {
		ps[i] = fmt.Sprintf("$%d", start+i)
	}
	return ps
}

func scanRecords(rows pgx.Rows) ([]*entity.Record, error) {
	var records []*entity.Record
	for rows.Next() {
		rec := &entity.Record{}
		var angel string
		if err := rows.Scan(&rec.ID, &rec.Nickname.ID, &rec.Nickname.Name, &rec.Flavor.ID, &rec.Flavor.Name, &angel, &rec.EatenAt); err != nil {
			return nil, fmt.Errorf("records scan: %w", err)
		}
		rec.Angel = entity.Angel(angel)
		records = append(records, rec)
	}
	return records, rows.Err()
}

func scanRecord(row pgx.Row) (*entity.Record, error) {
	rec := &entity.Record{}
	var angel string
	if err := row.Scan(&rec.ID, &rec.Nickname.ID, &rec.Nickname.Name, &rec.Flavor.ID, &rec.Flavor.Name, &angel, &rec.EatenAt); err != nil {
		if err == pgx.ErrNoRows {
			return nil, repository.ErrNotFound
		}
		return nil, err
	}
	rec.Angel = entity.Angel(angel)
	return rec, nil
}
