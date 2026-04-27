package repository

import (
	"context"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
)

type FlavorRepository interface {
	List(ctx context.Context) ([]*entity.Flavor, error)
}
