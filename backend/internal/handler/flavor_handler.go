package handler

import (
	"net/http"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/hrn-tmy/chocoball-counter/internal/usecase"
	"github.com/hrn-tmy/chocoball-counter/pkg/response"
)

type FlavorHandler struct {
	usecase *usecase.FlavorUsecase
}

func NewFlavorHandler(uc *usecase.FlavorUsecase) *FlavorHandler {
	return &FlavorHandler{usecase: uc}
}

func (h *FlavorHandler) List(w http.ResponseWriter, r *http.Request) {
	flavors, err := h.usecase.List(r.Context())
	if err != nil {
		response.Error(w, http.StatusInternalServerError, "internal server error")
		return
	}

	data := flavors
	if data == nil {
		data = []*entity.Flavor{}
	}
	response.JSON(w, http.StatusOK, map[string]any{"data": data})
}
