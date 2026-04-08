let carros_estacionados=0;
const limitemaximo=4;
console.log("---Iniciando Verificação de Vagas---");
for(let vaga=1;vaga<=10;vaga++){
    if(vaga===7|| vaga===7){
        console.log(`vaga ${vaga}:[interditada]-pulando...`);
        continue;}
        carros_estacionados++;
        console.log(`vaga ${vaga}:[livre]->Carro Estacionado! (total:${carros_estacionados})`);
        if(carros_estacionados===limitemaximo){
            console.log("LIMITE ATINGIDO! FECHAR PORTÃO---");
            break;}
        }
        console.log("Relatorio Final:O Portão de entrega encerrada");
