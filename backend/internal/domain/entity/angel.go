package entity

type Angel string

const (
	AngelNone   Angel = "なし"
	AngelSilver Angel = "銀"
	AngelGold   Angel = "金"
)

func (a Angel) IsValid() bool {
	switch a {
	case AngelNone, AngelSilver, AngelGold:
		return true
	}
	return false
}
