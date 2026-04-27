package repository

import (
	"context"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
)

type RecordFilter struct {
	Page        int
	PerPage     int
	DateFrom    string
	DateTo      string
	NicknameIDs []int
	FlavorIDs   []int
	Angels      []entity.Angel
}

type RecordRepository interface {
	List(ctx context.Context, filter RecordFilter) ([]*entity.Record, int, error)
	GetByID(ctx context.Context, id int) (*entity.Record, error)
	Create(ctx context.Context, nicknameID, flavorID int, angel entity.Angel, eatenAt string) (*entity.Record, error)
	Update(ctx context.Context, id, nicknameID, flavorID int, angel entity.Angel, eatenAt string) (*entity.Record, error)
	Delete(ctx context.Context, id int) error
	GetSummary(ctx context.Context) (*entity.Summary, error)
}
