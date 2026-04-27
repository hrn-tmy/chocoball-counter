package entity

type Record struct {
	ID       int      `json:"id"`
	Nickname Nickname `json:"nickname"`
	Flavor   Flavor   `json:"flavor"`
	Angel    Angel    `json:"angel"`
	EatenAt  string   `json:"eatenAt"`
}
