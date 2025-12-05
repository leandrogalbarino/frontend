import { useParams } from 'react-router-dom';

function recipeDetails() {
  const params = useParams();
  const { id } = params;
  console.log(params);

  return (
    <div>
      <h1>Details {id} </h1>
    </div>
  );
}

export default recipeDetails;
