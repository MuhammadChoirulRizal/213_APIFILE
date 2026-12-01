const db = require("../models");

const Komik = db.Komik;
const Penulis = db.Penulis;
const Genre = db.Genre;

// Mengubah genre_ids menjadi array angka.
// Mendukung JSON array [1,2], string "1,2", atau angka tunggal (form-data).
function parseGenreIds(value) {
    if (value === undefined || value === null || value === "") return undefined;
    if (Array.isArray(value)) return value.map(Number).filter(Number.isFinite);
    if (typeof value === "number") return [value];
    if (typeof value === "string") {
        return value
            .replace(/[\[\]\s]/g, "")
            .split(",")
            .filter(Boolean)
            .map(Number)
            .filter(Number.isFinite);
    }
    return undefined;
}

async function getAll(req, res) {
    try {
        const komik = await Komik.findAll({
            include: [
                {
                    model: Penulis,
                    as: "penulis",
                    attributes: ["id", "nama", "email"]
                },
                {
                    model: Genre,
                    as: "genre",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(200).json(komik);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

