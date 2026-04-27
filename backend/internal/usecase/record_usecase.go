package usecase

import (
	"context"
	"fmt"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/hrn-tmy/chocoball-counter/internal/domain/repository"
)

type RecordUsecase struct {
	repo repository.RecordRepository
}

func NewRecordUsecase(repo repository.RecordRepository) *RecordUsecase {
	return &RecordUsecase{repo: repo}
}

func (u *RecordUsecase) List(ctx context.Context, filter repository.RecordFilter) ([]*entity.Record, int, error) {
	records, total, err := u.repo.List(ctx, filter)
	if err != nil {
		return nil, 0, fmt.Errorf("RecordUsecase.List: %w", err)
	}
	return records, total, nil
}

func (u *RecordUsecase) GetSummary(ctx context.Context) (*entity.Summary, error) {
	s, err := u.repo.GetSummary(ctx)
	if err != nil {
		return nil, fmt.Errorf("RecordUsecase.GetSummary: %w", err)
	}
	return s, nil
}

func (u *RecordUsecase) Create(ctx context.Context, nicknameID, flavorID int, angel entity.Angel, eatenAt string) (*entity.Record, error) {
	rec, err := u.repo.Create(ctx, nicknameID, flavorID, angel, eatenAt)
	if err != nil {
		return nil, fmt.Errorf("RecordUsecase.Create: %w", err)
	}
	return rec, nil
}

func (u *RecordUsecase) Update(ctx context.Context, id, nicknameID, flavorID int, angel entity.Angel, eatenAt string) (*entity.Record, error) {
	rec, err := u.repo.Update(ctx, id, nicknameID, flavorID, angel, eatenAt)
	if err != nil {
		return nil, fmt.Errorf("RecordUsecase.Update: %w", err)
	}
	return rec, nil
}

func (u *RecordUsecase) Delete(ctx context.Context, id int) error {
	if err := u.repo.Delete(ctx, id); err != nil {
		return fmt.Errorf("RecordUsecase.Delete: %w", err)
	}
	return nil
}
