-- name: CreateRecord :one
INSERT INTO records (nickname_id, flavor_id, angel, eaten_at)
VALUES ($1, $2, $3::angel_type, $4)
RETURNING id;

-- name: UpdateRecord :exec
UPDATE records
SET nickname_id = $2, flavor_id = $3, angel = $4::angel_type, eaten_at = $5, updated_at = NOW()
WHERE id = $1;

-- name: DeleteRecord :exec
DELETE FROM records WHERE id = $1;

-- name: GetRecordByID :one
SELECT
    r.id,
    r.nickname_id, n.name AS nickname_name,
    r.flavor_id,   fl.name AS flavor_name,
    r.angel::text  AS angel,
    r.eaten_at::text AS eaten_at
FROM records r
JOIN nicknames n  ON r.nickname_id = n.id
JOIN flavors   fl ON r.flavor_id   = fl.id
WHERE r.id = $1;

-- name: GetSummary :one
SELECT
    COUNT(*)                                    AS total,
    COUNT(*) FILTER (WHERE angel = '金')        AS gold_count,
    COUNT(*) FILTER (WHERE angel = '銀')        AS silver_count
FROM records;
