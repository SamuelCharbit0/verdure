import { useState } from 'react';
import { formaterPrix } from '../utils/format.js';

const LIBELLES = {
	facile: 'Facile',
	intermediaire: 'Intermédiaire',
	expert: 'Expert',
};

function CartePlante({ plante, onAjouter }) {
	const [details, setDetails] = useState(false);
	const [likes, setLikes] = useState(0);

	return (
		<article className='produit'>
			<div>
				<div
					className='produit-image'
					style={{ backgroundColor: plante.couleur }}
				></div>

				<p className='etiquette'>{LIBELLES[plante.difficulte]}</p>

				{plante.prix < 15 && (
					<p className='etiquette etiquette-prix'>Petit prix</p>
				)}

				<h3>{plante.nom}</h3>
				<p className='nom-latin'>{plante.nomLatin}</p>

				<button
					type='button'
					className='lien-details'
					onClick={() => setDetails(!details)}
				>
					{details ? 'Masquer' : 'Détails'}
				</button>

				{details && (
					<div>
						<p>Lumière : {plante.lumiere}</p>
						<p>Arrosage : {plante.arrosage}</p>
					</div>
				)}
			</div>

			<button
				type='button'
				className='lien-details'
				onClick={() => setLikes(likes + 1)}
			>
				J'aime ({likes})
			</button>

			<div className='produit-bas'>
				<p className='prix'>{formaterPrix(plante.prix)}</p>

				<button
					type='button'
					className='bouton-ajouter'
					onClick={() => onAjouter(plante)}
				>
					Ajouter
				</button>
			</div>
		</article>
	);
}

export default CartePlante;