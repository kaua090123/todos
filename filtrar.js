// Cria variavel que armazena uma lista (array)
const usuarios = [
    
    {nome: "Carlos", idade: 32 },
    {nome: "Ana", idade: 28},
    {nome: "Felipe", idade: 40 }
    ];

    // Encontrando um objeto - usando find- === procura um objeto exatamente igual
    const ana= usuarios.find(usuario => usuario.nome = "Ana"); console.log(ana);

    // Piltrando objetos
    const usuariosAcimaDe30= usuarios.filter(usuario => usuario.idade > 30); console.log(usuariosAcimaDe30);

    // Ordenando objetos por idade
    const usuariosOrdenadosPorIdade = usuarios.sort((a, b) => b.idade - a.idade);
    console.log(usuariosOrdenadosPorIdade);

     // Ordenando objetos por idade 
     const usuariosOrdenadosPorIdade2 = usuarios.sort((a, b) => a.idade - b.idade);
     console.log(usuariosOrdenadosPorIdade2);