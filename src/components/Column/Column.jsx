import Card from "../Card/Card"
import cards from "../../data";
function Column({title,status}){
    return(
        <div className="main__column column">
                <div className="column__title">
                  <p>{title}</p>
                </div>
                <div className="cards">
                    {cards
                    .filter((card) => card.status === status)
                    .map((card) => (
                        <Card key={card.id} card={card} />
                    ))}
                </div>
        </div>
    );
}
export default Column;