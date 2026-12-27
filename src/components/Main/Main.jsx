import Column from "../Column/Column";
import { useState, useEffect } from "react";
function Main() {
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 2000);
    }, []);
  return (
    <main className="main">
      <div className="container">
        <div className="main__block"> 
            {isLoading ? (<p className="loading">Данные загружаются...</p>) : (<div className="main__content">
          
            <Column title="Без статуса" status="Без статуса" />
            <Column title="Нужно сделать" status="Нужно сделать" />
            <Column title="В работе" status="В работе" />
            <Column title="Тестирование" status="Тестирование" />
            <Column title="Готово" status="Готово" />
          </div>
            )}
        </div>
      </div>
    </main>
  );
}
export default Main;
