package persistence

import (
	"context"
	"fmt"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/jackc/pgx/v5/pgxpool"
)

type flavorRepository struct {
	db *pgxpool.Pool
}

func NewFlavorRepository(db *pgxpool.Pool) *flavorRepository {
	return &flavorRepository{db: db}
}

func (r *flavorRepository) List(ctx context.Context) ([]*entity.Flavor, error) {
	rows, err := r.db.Query(ctx, `SELECT id, name FROM flavors ORDER BY id`)
	if err != nil {
		return nil, fmt.Errorf("flavors query: %w", err)
	}
	defer rows.Close()

	var flavors []*entity.Flavor
	for rows.Next() {
		f := &entity.Flavor{}
		if err := rows.Scan(&f.ID, &f.Name); err != nil {
			return nil, fmt.Errorf("flavors scan: %w", err)
		}
		flavors = append(flavors, f)
	}
	return flavors, rows.Err()
}
