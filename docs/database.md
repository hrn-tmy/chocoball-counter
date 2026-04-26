# テーブル定義書

ドライバー: PostgreSQL

## ER図

```mermaid
erDiagram
    nicknames {
        SERIAL id PK
        VARCHAR name
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    flavors {
        SERIAL id PK
        VARCHAR name
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    records {
        SERIAL id PK
        INTEGER nickname_id FK
        INTEGER flavor_id FK
        angel_type angel
        DATE eaten_at
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    groups {
        SERIAL id PK
        VARCHAR name
        INTEGER target
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    group_members {
        SERIAL id PK
        INTEGER group_id FK
        INTEGER nickname_id FK
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    nicknames ||--o{ records : "nickname_id"
    flavors ||--o{ records : "flavor_id"
    groups ||--o{ group_members : "group_id"
    nicknames ||--o{ group_members : "nickname_id"
```

## テーブル定義

### nicknames

| カラム名   | 型          | 制約                   |
| ---------- | ----------- | ---------------------- |
| id         | SERIAL      | PRIMARY KEY            |
| name       | VARCHAR(50) | NOT NULL               |
| created_at | TIMESTAMPTZ | NOT NULL DEFAULT NOW() |
| updated_at | TIMESTAMPTZ | NOT NULL DEFAULT NOW() |

### flavors

| カラム名   | 型          | 制約                   |
| ---------- | ----------- | ---------------------- |
| id         | SERIAL      | PRIMARY KEY            |
| name       | VARCHAR(50) | NOT NULL               |
| created_at | TIMESTAMPTZ | NOT NULL DEFAULT NOW() |
| updated_at | TIMESTAMPTZ | NOT NULL DEFAULT NOW() |

### records

`angel` カラムはPostgreSQLのENUM型 `angel_type` を使用。

```sql
CREATE TYPE angel_type AS ENUM ('なし', '銀', '金');
```

| カラム名    | 型          | 制約                        |
| ----------- | ----------- | --------------------------- |
| id          | SERIAL      | PRIMARY KEY                 |
| nickname_id | INTEGER     | NOT NULL, FK → nicknames.id |
| flavor_id   | INTEGER     | NOT NULL, FK → flavors.id   |
| angel       | angel_type  | NOT NULL                    |
| eaten_at    | DATE        | NOT NULL                    |
| created_at  | TIMESTAMPTZ | NOT NULL DEFAULT NOW()      |
| updated_at  | TIMESTAMPTZ | NOT NULL DEFAULT NOW()      |

**インデックス:** `nickname_id`, `eaten_at`

### groups

| カラム名   | 型           | 制約                   |
| ---------- | ------------ | ---------------------- |
| id         | SERIAL       | PRIMARY KEY            |
| name       | VARCHAR(100) | NOT NULL               |
| target     | INTEGER      | NOT NULL DEFAULT 5     |
| created_at | TIMESTAMPTZ  | NOT NULL DEFAULT NOW() |
| updated_at | TIMESTAMPTZ  | NOT NULL DEFAULT NOW() |

### group_members

| カラム名    | 型          | 制約                        |
| ----------- | ----------- | --------------------------- |
| id          | SERIAL      | PRIMARY KEY                 |
| group_id    | INTEGER     | NOT NULL, FK → groups.id    |
| nickname_id | INTEGER     | NOT NULL, FK → nicknames.id |
| created_at  | TIMESTAMPTZ | NOT NULL DEFAULT NOW()      |
| updated_at  | TIMESTAMPTZ | NOT NULL DEFAULT NOW()      |

**インデックス:** `group_id`, `nickname_id`
