package repository

import (
	"context"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
)

type NicknameRepository interface {
	List(ctx context.Context) ([]*entity.Nickname, error)
}
