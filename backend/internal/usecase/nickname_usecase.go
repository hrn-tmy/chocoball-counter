package usecase

import (
	"context"
	"fmt"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/hrn-tmy/chocoball-counter/internal/domain/repository"
)

type NicknameUsecase struct {
	repo repository.NicknameRepository
}

func NewNicknameUsecase(repo repository.NicknameRepository) *NicknameUsecase {
	return &NicknameUsecase{repo: repo}
}

func (u *NicknameUsecase) List(ctx context.Context) ([]*entity.Nickname, error) {
	nicknames, err := u.repo.List(ctx)
	if err != nil {
		return nil, fmt.Errorf("NicknameUsecase.List: %w", err)
	}
	return nicknames, nil
}
