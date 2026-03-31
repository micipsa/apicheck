// ============================================================
// ÉTAPE 1 : Importation des dépendances nécessaires
// ============================================================
// - React        : la bibliothèque principale pour créer des composants
// - useState     : hook qui permet de créer et gérer un état local dans un composant fonctionnel
// - useEffect    : hook qui permet d'exécuter du code après le rendu du composant (ex: appel API)
import React, { useState, useEffect } from "react";

// - axios        : bibliothèque HTTP qui simplifie les requêtes vers des APIs (GET, POST, etc.)
import axios from "axios";

// - UserList.css : fichier de styles CSS pour la mise en forme du composant
import "./UserList.css";

// ============================================================
// ÉTAPE 2 : Création du composant fonctionnel UserList
// ============================================================
// On utilise une fonction fléchée (arrow function) pour définir le composant.
// Un composant fonctionnel est une fonction qui retourne du JSX (HTML dans JavaScript).
const UserList = () => {

  // ==========================================================
  // ÉTAPE 3 : Déclaration des états avec le hook useState
  // ==========================================================

  // useState retourne un tableau avec 2 éléments :
  //   [0] La valeur actuelle de l'état
  //   [1] La fonction pour modifier cet état

  // → listOfUser : tableau qui contiendra la liste des utilisateurs récupérés depuis l'API
  //   Initialisé à un tableau vide [] car on n'a pas encore les données
  const [listOfUser, setListOfUser] = useState([]);

  // → loading : booléen qui indique si les données sont en cours de chargement
  //   Initialisé à true car au démarrage, on attend les données
  const [loading, setLoading] = useState(true);

  // → searchTerm : chaîne de caractères pour stocker le texte de recherche de l'utilisateur
  //   Initialisé à une chaîne vide "" (pas de filtre au départ)
  const [searchTerm, setSearchTerm] = useState("");

  // ==========================================================
  // ÉTAPE 4 : Récupération des données avec useEffect et axios
  // ==========================================================
  // useEffect prend 2 arguments :
  //   1) Une fonction callback qui contient le code à exécuter
  //   2) Un tableau de dépendances [] — ici vide, ce qui signifie que
  //      le code s'exécute UNE SEULE FOIS après le premier rendu du composant
  useEffect(() => {
    // axios.get() envoie une requête HTTP GET vers l'URL de l'API JSONPlaceholder
    // Cette API publique retourne une liste de 10 utilisateurs fictifs
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      // .then() est exécuté quand la requête réussit
      // response.data contient les données JSON retournées par l'API
      .then((response) => {
        // On enregistre les données reçues dans l'état listOfUser
        // setListOfUser remplace le tableau vide [] par le tableau d'utilisateurs
        setListOfUser(response.data);
        // On passe loading à false car les données sont maintenant chargées
        setLoading(false);
      })
      // .catch() est exécuté si la requête échoue (erreur réseau, serveur, etc.)
      .catch((error) => {
        // On affiche l'erreur dans la console pour le débogage
        console.error("Erreur lors de la récupération des utilisateurs:", error);
        // On arrête le chargement même en cas d'erreur
        setLoading(false);
      });
  }, []); // ← tableau de dépendances vide = exécution au montage du composant uniquement

  // ==========================================================
  // ÉTAPE 5 : Filtrage des utilisateurs selon la recherche
  // ==========================================================
  // On utilise la méthode .filter() pour créer un nouveau tableau
  // contenant uniquement les utilisateurs qui correspondent au terme de recherche.
  // La recherche est insensible à la casse grâce à .toLowerCase()
  const filteredUsers = listOfUser.filter(
    (user) =>
      // On vérifie si le nom, le username ou l'email contient le terme recherché
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ==========================================================
  // ÉTAPE 6 : Affichage conditionnel — écran de chargement
  // ==========================================================
  // Si loading est true, on affiche une animation de chargement
  // au lieu de la liste des utilisateurs
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader">
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <span className="loader-text">Chargement...</span>
        </div>
      </div>
    );
  }

  // ==========================================================
  // ÉTAPE 7 : Rendu principal du composant (JSX)
  // ==========================================================
  // On retourne le JSX qui décrit l'interface utilisateur
  return (
    <div className="user-list-page">

      {/* ====================================================
          ÉTAPE 7a : En-tête (Header) avec titre et barre de recherche
          ==================================================== */}
      <header className="header">
        <div className="header-content">
          {/* Groupe titre : icône + titre + sous-titre avec le nombre d'utilisateurs */}
          <div className="header-title-group">
            <div className="header-icon">
              {/* Icône SVG représentant un groupe d'utilisateurs */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div>
              <h1>Répertoire Utilisateurs</h1>
              {/* Affichage dynamique du nombre d'utilisateurs trouvés */}
              {/* On utilise l'opérateur ternaire pour gérer le pluriel */}
              <p className="header-subtitle">
                {filteredUsers.length} utilisateur{filteredUsers.length !== 1 ? "s" : ""} trouvé{filteredUsers.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {/* Barre de recherche */}
          {/* L'input est contrôlé : sa valeur est liée à l'état searchTerm */}
          {/* À chaque frappe, onChange met à jour searchTerm via setSearchTerm */}
          <div className="search-container">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              id="search-users"
              type="text"
              className="search-input"
              placeholder="Rechercher un utilisateur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* ====================================================
          ÉTAPE 7b : Grille des cartes utilisateurs — .map()
          ====================================================
          On utilise filteredUsers.map() pour parcourir le tableau
          et générer une carte (JSX) pour CHAQUE utilisateur.
          
          .map() prend une fonction callback avec 2 paramètres :
            - user  : l'objet utilisateur courant
            - index : la position dans le tableau (utilisé pour l'animation)
          
          IMPORTANT : chaque élément dans un .map() doit avoir une prop "key"
          unique pour que React puisse identifier chaque élément efficacement.
          Ici on utilise user.id comme clé.
          ==================================================== */}
      <div className="users-grid">
        {filteredUsers.map((user, index) => (
          <div
            className="user-card"
            key={user.id}
            // Animation décalée : chaque carte apparaît 0.08s après la précédente
            style={{ animationDelay: `${index * 0.08}s` }}
          >

            {/* ---- Section Avatar et nom ---- */}
            {/* On affiche les initiales du nom avec un fond en dégradé unique */}
            <div className="card-header-section">
              <div className="avatar" style={{ background: getGradient(user.id) }}>
                {/* getInitials() extrait les initiales du nom complet */}
                {getInitials(user.name)}
              </div>
              <div className="user-main-info">
                {/* Nom complet de l'utilisateur (ex: "Leanne Graham") */}
                <h2 className="user-name">{user.name}</h2>
                {/* Nom d'utilisateur précédé de @ (ex: "@Bret") */}
                <span className="user-username">@{user.username}</span>
              </div>
            </div>

            {/* ---- Section Informations de contact ---- */}
            <div className="card-body">

              {/* Email de l'utilisateur */}
              <div className="info-row">
                <div className="info-icon email-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <span className="info-text">{user.email}</span>
              </div>

              {/* Numéro de téléphone */}
              <div className="info-row">
                <div className="info-icon phone-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <span className="info-text">{user.phone}</span>
              </div>

              {/* Site web — lien cliquable qui s'ouvre dans un nouvel onglet */}
              <div className="info-row">
                <div className="info-icon web-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="info-link"
                >
                  {user.website}
                </a>
              </div>

              {/* Adresse — on affiche suite, rue et ville depuis l'objet address */}
              <div className="info-row">
                <div className="info-icon location-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span className="info-text">
                  {user.address.suite}, {user.address.street}, {user.address.city}
                </span>
              </div>

              {/* ---- Section Entreprise ---- */}
              {/* On affiche le nom de l'entreprise et sa phrase d'accroche */}
              <div className="company-section">
                <div className="company-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                  <span>{user.company.name}</span>
                </div>
                {/* catchPhrase : la devise / slogan de l'entreprise */}
                <p className="company-catchphrase">"{user.company.catchPhrase}"</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ====================================================
          ÉTAPE 7c : Message quand aucun résultat n'est trouvé
          ====================================================
          Si filteredUsers est vide (length === 0), on affiche
          un message indiquant qu'aucun utilisateur ne correspond
          à la recherche. On utilise l'opérateur && (ET logique)
          pour le rendu conditionnel.
          ==================================================== */}
      {filteredUsers.length === 0 && (
        <div className="no-results">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="8" y1="8" x2="14" y2="14" />
            <line x1="14" y1="8" x2="8" y2="14" />
          </svg>
          <p>Aucun utilisateur trouvé pour "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
};

// ============================================================
// ÉTAPE 8 : Fonctions utilitaires (définies en dehors du composant)
// ============================================================

// getInitials() : extrait les initiales d'un nom complet
// Exemple : "Leanne Graham" → "LG"
// 1. split(" ")     → sépare le nom en mots : ["Leanne", "Graham"]
// 2. map(n => n[0]) → prend la première lettre de chaque mot : ["L", "G"]
// 3. join("")       → les assemble en une chaîne : "LG"
// 4. substring(0,2) → garde seulement les 2 premières lettres (sécurité)
// 5. toUpperCase()  → convertit en majuscules
const getInitials = (name) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
};

// getGradient() : retourne un dégradé de couleur unique selon l'id de l'utilisateur
// On utilise le modulo (%) pour boucler sur le tableau de 10 dégradés
// Exemple : id=1 → index 0, id=2 → index 1, ... id=11 → index 0 (boucle)
const getGradient = (id) => {
  const gradients = [
    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    "linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)",
    "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
    "linear-gradient(135deg, #f5576c 0%, #ff7eb3 100%)",
    "linear-gradient(135deg, #667eea 0%, #43e97b 100%)",
  ];
  // (id - 1) car les ids commencent à 1, mais les index du tableau commencent à 0
  return gradients[(id - 1) % gradients.length];
};

// ============================================================
// ÉTAPE 9 : Exportation du composant
// ============================================================
// On exporte le composant pour pouvoir l'importer dans App.js
// avec : import UserList from './UserList';
export default UserList;
