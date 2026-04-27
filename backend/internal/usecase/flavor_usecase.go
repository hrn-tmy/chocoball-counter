package usecase

import (
	"context"
	"fmt"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/hrn-tmy/chocoball-counter/internal/domain/repository"
)

type FlavorUsecase struct {
	repo repository.FlavorRepository
}

func NewFlavorUsecase(repo repository.FlavorRepository) *FlavorUsecase {
	return &FlavorUsecase{repo: repo}
}

func (u *FlavorUsecase) List(ctx context.Context) ([]*entity.Flavor, error) {
	flavors, err := u.repo.List(ctx)
	if err != nil {
		return nil, fmt.Errorf("FlavorUsecase.List: %w", err)
	}
	return flavors, nil
}
