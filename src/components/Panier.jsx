import { formaterPrix } from '../utils/format.js';

function Panier({ lignes, onRetirer, onVider }) {
	const total = lignes.reduce((somme, ligne) => somme + ligne.plante.prix, 0);

	return (
		<aside className='panier' id='panier'>
			<h2>Mon panier ({lignes.length})</h2>

			{lignes.length === 0 ? (
				<p className='panier-vide'>Votre panier est vide.</p>
			) : (
				<div>
					{lignes.map((ligne) => (
						<div key={ligne.id}>
							<p>
								{ligne.plante.nom} ·{' '}
								{formaterPrix(ligne.plante.prix)}
							</p>

							<button
								type='button'
								onClick={() => onRetirer(ligne.id)}
							>
								Retirer
							</button>
						</div>
					))}
				</div>
			)}

			<p className='panier-total'>Total : {formaterPrix(total)}</p>

			<button type='button' className='bouton' onClick={onVider}>
				Vider le panier
			</button>
		</aside>
	);
}

export default Panier;