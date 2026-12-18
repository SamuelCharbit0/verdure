// Presque tout le site est écrit dans ce seul composant.
// Hero et Footer sont déjà extraits : servez-vous-en comme modèles.
// Partie 1 du TP : extraire CartePlante et Header.


import { useState } from 'react';
import { plantes } from './data/plantes.js';
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';
import CartePlante from './components/CartePlante.jsx';
import Header from './components/Header.jsx';
import Bandeau from './components/Bandeau.jsx';
import Conseil from './components/Conseil.jsx';
import Panier from './components/Panier.jsx';

const conseils = [
	{
		titre: 'Arroser moins',
		texte: 'La plupart des plantes meurent d’un excès d’eau, touchez la terre avant d’arroser.',
	},
	{
		titre: 'Tourner le pot',
		texte: 'Un quart de tour chaque semaine pour une pousse bien droite.',
	},
	{
		titre: 'Dépoussiérer',
		texte: 'Un chiffon humide sur les feuilles, elles captent mieux la lumière.',
	},
];

function App() {
	const [sombre, setSombre] = useState(false);
	const [difficulte, setDifficulte] = useState('toutes');
	const [recherche, setRecherche] = useState('');
	const [lignes, setLignes] = useState([]);
	const [prochainId, setProchainId] = useState(1);

	const plantesFiltrees = plantes.filter((plante) => {
		const correspondDifficulte =
			difficulte === 'toutes' || plante.difficulte === difficulte;

		const texteRecherche = recherche.toLowerCase();

		const correspondRecherche =
			plante.nom.toLowerCase().includes(texteRecherche) ||
			plante.nomLatin.toLowerCase().includes(texteRecherche);

		return correspondDifficulte && correspondRecherche;
	});

	function basculerTheme() {
		setSombre(!sombre);
	}

	function ajouterAuPanier(plante) {
		const nouvelleLigne = {
			id: prochainId,
			plante: plante,
		};

		setLignes([...lignes, nouvelleLigne]);
		setProchainId(prochainId + 1);
	}

	function retirerDuPanier(id) {
		setLignes(lignes.filter((ligne) => ligne.id !== id));
	}

	function viderLePanier() {
		setLignes([]);
	}

	return (
		<div className={sombre ? 'site sombre' : 'site'}>
			<Header sombre={sombre} onBasculerTheme={basculerTheme} />

			<Bandeau message="Livraison offerte dès 40 € d'achat" />
      

			<Hero />

			<div className='boutique-page' id='boutique'>
				<section className='boutique'>
					<div className='boutique-entete'>
						<h2>Toutes nos plantes</h2>
						<p className='nb-plantes'>
							{plantesFiltrees.length} plante
							{plantesFiltrees.length > 1 ? 's' : ''}
						</p>
					</div>

					<div className='outils'>
						<input
							type='search'
							placeholder='Rechercher une plante…'
							value={recherche}
							onChange={(event) =>
								setRecherche(event.target.value)
							}
						/>

						<select
							value={difficulte}
							onChange={(event) =>
								setDifficulte(event.target.value)
							}
						>
							<option value='toutes'>
								Toutes les difficultés
							</option>
							<option value='facile'>Facile</option>
							<option value='intermediaire'>Intermédiaire</option>
							<option value='expert'>Expert</option>
						</select>
					</div>

					<div className='produits'>
						{plantesFiltrees.map((plante) => (
							<CartePlante
								key={plante.id}
								plante={plante}
								onAjouter={ajouterAuPanier}
							/>
						))}
					</div>
					{plantesFiltrees.length > 0 ? (
						<div className='produits'>
							{plantesFiltrees.map((plante) => (
								<CartePlante key={plante.id} plante={plante} />
							))}
						</div>
					) : (
						<div className='message-vide'>
							<p>Aucune plante ne correspond à votre recherche.</p>
							<button
								type='button'
								className='bouton'
								onClick={() => {
									setRecherche('');
									setDifficulte('toutes');
								}}
							>
								Réinitialiser
							</button>
						</div>
					)}
				</section>

				<Panier
					lignes={lignes}
					onRetirer={retirerDuPanier}
					onVider={viderLePanier}
				/>
			</div>

			<section className='conseils'>
				{conseils.map(({ titre, texte }) => (
					<Conseil key={titre} titre={titre} texte={texte} />
				))}
			</section>

			<Footer />
		</div>
	);
}

export default App;