package handler

import (
	"net/http"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/hrn-tmy/chocoball-counter/internal/usecase"
	"github.com/hrn-tmy/chocoball-counter/pkg/response"
)

type NicknameHandler struct {
	usecase *usecase.NicknameUsecase
}

func NewNicknameHandler(uc *usecase.NicknameUsecase) *NicknameHandler {
	return &NicknameHandler{usecase: uc}
}

func (h *NicknameHandler) List(w http.ResponseWriter, r *http.Request) {
	nicknames, err := h.usecase.List(r.Context())
	if err != nil {
		response.Error(w, http.StatusInternalServerError, "internal server error")
		return
	}

	data := nicknames
	if data == nil {
		data = []*entity.Nickname{}
	}
	response.JSON(w, http.StatusOK, map[string]any{"data": data})
}
