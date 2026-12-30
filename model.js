// Modèle k-NN de Smart Diagnostic.
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].

// Distance euclidienne : plus elle est petite, plus les deux sons se ressemblent.
function distance(a,b){
  let somme=0;
  for(let i=0;i<a.length;i++){
    const ecart=a[i]-b[i];
    somme+=ecart*ecart;
  }
  return Math.sqrt(somme);
}

// Classe un nouveau son v en le comparant aux exemples enregistrés (samples).
function classify(samples,v,k,maxDistance){
  // Sécurité : il faut au moins k exemples pour trouver k voisins.
  if(samples.length<k)throw new Error('Pas assez d’exemples : '+samples.length+' pour k = '+k+'.');
  // 1. Distance entre v et chaque exemple, puis tri du plus proche au plus éloigné.
  const voisins=samples.map(s=>({label:s.label,d:distance(s.v,v)})).sort((x,y)=>x.d-y.d);
  // 2. Vote des k plus proches : [arrêt, A, B].
  const votes=[0,0,0];
  for(let i=0;i<k;i++)votes[voisins[i].label]++;
  // 3. La classe gagnante doit avoir plus de la moitié des votes.
  const max=Math.max(...votes);
  let label=max>k/2?votes.indexOf(max):-1;
  // 4. Rejet si même l'exemple le plus proche est trop loin.
  const d=voisins[0].d;
  if(d>maxDistance)label=-1;
  return {label,votes,d};
}
