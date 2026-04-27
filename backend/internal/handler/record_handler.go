package handler

import (
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"strconv"

	"github.com/hrn-tmy/chocoball-counter/internal/domain/entity"
	"github.com/hrn-tmy/chocoball-counter/internal/domain/repository"
	"github.com/hrn-tmy/chocoball-counter/internal/usecase"
	"github.com/hrn-tmy/chocoball-counter/pkg/response"
)

type RecordHandler struct {
	usecase *usecase.RecordUsecase
}

func NewRecordHandler(uc *usecase.RecordUsecase) *RecordHandler {
	return &RecordHandler{usecase: uc}
}

type recordRequest struct {
	NicknameID int    `json:"nicknameId"`
	FlavorID   int    `json:"flavorId"`
	Angel      string `json:"angel"`
	EatenAt    string `json:"eatenAt"`
}

func (req *recordRequest) validate() string {
	if req.NicknameID <= 0 {
		return "nicknameId is required"
	}
	if req.FlavorID <= 0 {
		return "flavorId is required"
	}
	if !entity.Angel(req.Angel).IsValid() {
		return "angel must be one of: なし, 銀, 金"
	}
	if req.EatenAt == "" {
		return "eatenAt is required"
	}
	return ""
}

func (h *RecordHandler) List(w http.ResponseWriter, r *http.Request) {
	filter, msg := parseListFilter(r)
	if msg != "" {
		response.Error(w, http.StatusBadRequest, msg)
		return
	}

	records, total, err := h.usecase.List(r.Context(), filter)
	if err != nil {
		slog.Error("RecordHandler.List", "error", err)
		response.Error(w, http.StatusInternalServerError, "internal server error")
		return
	}

	if records == nil {
		records = []*entity.Record{}
	}
	response.JSON(w, http.StatusOK, map[string]any{
		"data":    records,
		"total":   total,
		"page":    filter.Page,
		"perPage": filter.PerPage,
	})
}

func (h *RecordHandler) Summary(w http.ResponseWriter, r *http.Request) {
	s, err := h.usecase.GetSummary(r.Context())
	if err != nil {
		slog.Error("RecordHandler.Summary", "error", err)
		response.Error(w, http.StatusInternalServerError, "internal server error")
		return
	}
	response.JSON(w, http.StatusOK, s)
}

func (h *RecordHandler) Create(w http.ResponseWriter, r *http.Request) {
	var req recordRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		response.Error(w, http.StatusBadRequest, "invalid request body")
		return
	}
	if msg := req.validate(); msg != "" {
		response.Error(w, http.StatusBadRequest, msg)
		return
	}

	rec, err := h.usecase.Create(r.Context(), req.NicknameID, req.FlavorID, entity.Angel(req.Angel), req.EatenAt)
	if err != nil {
		slog.Error("RecordHandler.Create", "error", err)
		response.Error(w, http.StatusInternalServerError, "internal server error")
		return
	}
	response.JSON(w, http.StatusCreated, rec)
}

func (h *RecordHandler) Update(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(w, r)
	if !ok {
		return
	}

	var req recordRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		response.Error(w, http.StatusBadRequest, "invalid request body")
		return
	}
	if msg := req.validate(); msg != "" {
		response.Error(w, http.StatusBadRequest, msg)
		return
	}

	rec, err := h.usecase.Update(r.Context(), id, req.NicknameID, req.FlavorID, entity.Angel(req.Angel), req.EatenAt)
	if err != nil {
		if errors.Is(err, repository.ErrNotFound) {
			response.Error(w, http.StatusNotFound, "record not found")
			return
		}
		slog.Error("RecordHandler.Update", "error", err)
		response.Error(w, http.StatusInternalServerError, "internal server error")
		return
	}
	response.JSON(w, http.StatusOK, rec)
}

func (h *RecordHandler) Delete(w http.ResponseWriter, r *http.Request) {
	id, ok := parseID(w, r)
	if !ok {
		return
	}

	if err := h.usecase.Delete(r.Context(), id); err != nil {
		if errors.Is(err, repository.ErrNotFound) {
			response.Error(w, http.StatusNotFound, "record not found")
			return
		}
		slog.Error("RecordHandler.Delete", "error", err)
		response.Error(w, http.StatusInternalServerError, "internal server error")
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

func parseID(w http.ResponseWriter, r *http.Request) (int, bool) {
	raw := r.PathValue("id")
	id, err := strconv.Atoi(raw)
	if err != nil || id <= 0 {
		response.Error(w, http.StatusBadRequest, "invalid id")
		return 0, false
	}
	return id, true
}

func parseListFilter(r *http.Request) (repository.RecordFilter, string) {
	q := r.URL.Query()

	page := queryInt(q.Get("page"), 1)
	if page < 1 {
		return repository.RecordFilter{}, "page must be >= 1"
	}
	perPage := queryInt(q.Get("per_page"), 20)
	if perPage < 1 || perPage > 20 {
		perPage = 20
	}

	filter := repository.RecordFilter{
		Page:     page,
		PerPage:  perPage,
		DateFrom: q.Get("date_from"),
		DateTo:   q.Get("date_to"),
	}

	for _, raw := range q["nickname_ids"] {
		id, err := strconv.Atoi(raw)
		if err != nil {
			return repository.RecordFilter{}, "invalid nickname_ids"
		}
		filter.NicknameIDs = append(filter.NicknameIDs, id)
	}

	for _, raw := range q["flavor_ids"] {
		id, err := strconv.Atoi(raw)
		if err != nil {
			return repository.RecordFilter{}, "invalid flavor_ids"
		}
		filter.FlavorIDs = append(filter.FlavorIDs, id)
	}

	for _, raw := range q["angels"] {
		a := entity.Angel(raw)
		if !a.IsValid() {
			return repository.RecordFilter{}, "invalid angels value: " + raw
		}
		filter.Angels = append(filter.Angels, a)
	}

	return filter, ""
}

func queryInt(s string, defaultVal int) int {
	if s == "" {
		return defaultVal
	}
	v, err := strconv.Atoi(s)
	if err != nil {
		return defaultVal
	}
	return v
}
