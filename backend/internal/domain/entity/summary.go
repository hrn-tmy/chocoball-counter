package entity

type Summary struct {
	Total        int `json:"total"`
	GoldCount    int `json:"goldCount"`
	SilverCount  int `json:"silverCount"`
	SilverTarget int `json:"silverTarget"`
}
