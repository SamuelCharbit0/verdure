import { useState } from 'react';

function Bandeau({ message }) {
	const [afficher, setAfficher] = useState(true);

	if (!afficher) {
		return null;
	}

	return (
		<div className='bandeau'>
			<p>{message}</p>

			<button type='button' onClick={() => setAfficher(false)}>
				Fermer
			</button>
		</div>
	);
}

export default Bandeau;