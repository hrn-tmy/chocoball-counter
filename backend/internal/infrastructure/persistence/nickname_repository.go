package persistence

import (
	"context"
	"fmt"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/jackc/pgx/v5/pgxpool"
)

type nicknameRepository struct {
	db *pgxpool.Pool
}

func NewNicknameRepository(db *pgxpool.Pool) *nicknameRepository {
	return &nicknameRepository{db: db}
}

func (r *nicknameRepository) List(ctx context.Context) ([]*entity.Nickname, error) {
	rows, err := r.db.Query(ctx, `SELECT id, name FROM nicknames ORDER BY id`)
	if err != nil {
		return nil, fmt.Errorf("nicknames query: %w", err)
	}
	defer rows.Close()

	var nicknames []*entity.Nickname
	for rows.Next() {
		n := &entity.Nickname{}
		if err := rows.Scan(&n.ID, &n.Name); err != nil {
			return nil, fmt.Errorf("nicknames scan: %w", err)
		}
		nicknames = append(nicknames, n)
	}
	return nicknames, rows.Err()
}
