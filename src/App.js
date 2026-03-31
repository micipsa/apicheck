// ============================================================
// App.js — Composant principal de l'application React
// ============================================================

// On importe le composant UserList depuis le fichier UserList.js
// Ce composant contient toute la logique de récupération et d'affichage
// de la liste des utilisateurs via l'API JSONPlaceholder
import UserList from './UserList';

// Le composant App est le point d'entrée de l'application React.
// C'est le composant "racine" qui est rendu dans index.js via :
//   <App /> → ReactDOM.render(<App />, document.getElementById('root'))
//
// Ici, App retourne simplement le composant <UserList />
// qui se charge de tout : appel API, gestion d'état, et affichage.
function App() {
  return <UserList />;
}

// On exporte App par défaut pour qu'il puisse être utilisé dans index.js
export default App;
