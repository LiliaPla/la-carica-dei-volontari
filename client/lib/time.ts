export function getAnniPassati(dataSpecifica: string | number | Date): number {
    const dataIniziale = new Date(dataSpecifica);
    const dataAttuale = new Date();
    
    let anni = dataAttuale.getFullYear() - dataIniziale.getFullYear();
    const meseAttuale = dataAttuale.getMonth();
    const meseIniziale = dataIniziale.getMonth();
    
    // Correzione se il compleanno di quest'anno non è ancora arrivato
    if (meseAttuale < meseIniziale || 
        (meseAttuale === meseIniziale && dataAttuale.getDate() < dataIniziale.getDate())) {
        anni--;
    }
    
    return anni;
}