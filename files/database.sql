-- ============================================
-- Base de données : gestion_stock
-- ============================================

CREATE DATABASE IF NOT EXISTS gestion_stock
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE gestion_stock;

-- Table des catégories
CREATE TABLE categories (
    id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nom         VARCHAR(100) NOT NULL,
    created_at  TIMESTAMP NULL,
    updated_at  TIMESTAMP NULL
);

-- Table principale des produits
CREATE TABLE produits (
    id              BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nom             VARCHAR(150)        NOT NULL,
    description     TEXT                NULL,
    prix            DECIMAL(10, 2)      NOT NULL DEFAULT 0.00,
    quantite        INT UNSIGNED        NOT NULL DEFAULT 0,
    categorie_id    BIGINT UNSIGNED     NULL,
    reference       VARCHAR(50)         UNIQUE NULL,
    actif           TINYINT(1)          NOT NULL DEFAULT 1,
    created_at      TIMESTAMP           NULL,
    updated_at      TIMESTAMP           NULL,

    CONSTRAINT fk_produit_categorie
        FOREIGN KEY (categorie_id)
        REFERENCES categories(id)
        ON DELETE SET NULL
);

-- Index pour les recherches fréquentes
CREATE INDEX idx_produits_nom        ON produits(nom);
CREATE INDEX idx_produits_categorie  ON produits(categorie_id);
CREATE INDEX idx_produits_actif      ON produits(actif);

-- ============================================
-- Données de test
-- ============================================

INSERT INTO categories (nom, created_at, updated_at) VALUES
    ('Informatique',    NOW(), NOW()),
    ('Mobilier',        NOW(), NOW()),
    ('Fournitures',     NOW(), NOW());

INSERT INTO produits (nom, description, prix, quantite, categorie_id, reference, actif, created_at, updated_at) VALUES
    ('Laptop Dell XPS 15',      'Processeur i7, 16Go RAM, 512Go SSD',   1299.99, 10, 1, 'INF-001', 1, NOW(), NOW()),
    ('Écran Samsung 27"',       'Résolution 4K, dalle IPS',              399.00,  25, 1, 'INF-002', 1, NOW(), NOW()),
    ('Bureau ergonomique',      'Bureau réglable en hauteur 140cm',      549.00,   8, 2, 'MOB-001', 1, NOW(), NOW()),
    ('Chaise de bureau',        'Chaise ergonomique avec accoudoirs',    289.00,  15, 2, 'MOB-002', 1, NOW(), NOW()),
    ('Ramette papier A4',       '500 feuilles 80g/m²',                     8.50, 200, 3, 'FOU-001', 1, NOW(), NOW()),
    ('Stylos BIC (lot 10)',     'Stylos bille bleus',                      4.20, 150, 3, 'FOU-002', 1, NOW(), NOW());
