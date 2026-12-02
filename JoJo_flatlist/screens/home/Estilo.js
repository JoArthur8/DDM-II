
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#100b19',
        paddingHorizontal: 20,
        paddingTop: 48
    },

    topo: {
        marginBottom: 18
    },

    marca: {
        color: '#e9c85b',
        fontSize: 17,
        fontWeight: 'bold',
        letterSpacing: 4,
        marginBottom: 15
    },

    titulo: {
        color: '#ffffff',
        fontSize: 37,
        fontWeight: '900',
        letterSpacing: 5,
        lineHeight: 45
    },

    tituloDestaque: {
        color: '#d94bb8',
        fontSize: 35,
        fontWeight: '900',
        letterSpacing: 5,
        lineHeight: 45
    },

    descricao: {
        color: '#a99bb7',
        fontSize: 14,
        letterSpacing: 2,
        marginTop: 12
    },

    linhaDecorativa: {
        height: 8,
        backgroundColor: '#e9c85b',
        width: '100%',
        marginBottom: 20
    },

    labelPesquisa: {
        color: '#e9c85b',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 2,
        marginBottom: 8
    },

    input: {
        backgroundColor: '#21172e',
        color: '#fff',
        borderWidth: 1,
        borderColor: '#69416f',
        padding: 14,
        borderRadius: 4,
        marginBottom: 15,
        fontSize: 17
    },

    filtros: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20
    },

    filtroBotao: {
        flex: 1,
        padding: 12,
        borderWidth: 1,
        borderColor: '#69416f',
        alignItems: 'center',
        borderRadius: 3
    },

    filtroAtivo: {
        backgroundColor: '#d94bb8',
        borderColor: '#d94bb8'
    },

    filtroTexto: {
        color: '#c6b8d0',
        fontSize: 15,
        fontWeight: 'bold',
        letterSpacing: 1
    },

    filtroTextoAtivo: {
        color: '#fff'
    },

    cabecalhoLista: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12
    },

    tituloLista: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
        letterSpacing: 2
    },

    contador: {
        color: '#a99bb7',
        fontSize: 18,
        letterSpacing: 1
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#21172e',
        borderWidth: 1,
        borderColor: '#493352',
        borderLeftWidth: 4,
        borderLeftColor: '#d94bb8',
        padding: 23,
        marginBottom: 10,
        borderRadius: 4
    },

    cardAtivo: {
        backgroundColor: '#382044',
        borderColor: '#e9c85b',
        borderLeftColor: '#e9c85b'
    },

    numeroCard: {
        width: 55,
        height: 55,
        backgroundColor: '#35213e',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12
    },

    numeroTexto: {
        color: '#e9c85b',
        fontWeight: 'bold',
        fontSize: 23
    },

    cardConteudo: {
        flex: 1,
       
    },

    tipoStand: {
        color: '#d94bb8',
        fontSize: 25,
        fontWeight: 'bold',
        letterSpacing: 2,
        marginBottom: 4
    },

    nomeStand: {
        color: '#fff',
        fontWeight: '900',
        fontSize: 29,
        letterSpacing: 1
    },

    usuarioStand: {
        color: '#a99bb7',
        fontSize:25,
        marginTop: 5
    },

    favorito: {
        padding: 5
    },

    estrela: {
        color: '#e9c85b',
        fontSize: 40
    },

    vazio: {
        color: '#a99bb7',
        textAlign: 'center',
        marginTop: 30,
        fontSize: 22
    },

    detalhes: {
        backgroundColor: '#35213e',
        borderWidth: 1,
        borderColor: '#e9c85b',
        padding: 15,
        marginTop: 10,
        marginBottom: 8
    },

    detalhesTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },

    detalhesLabel: {
        color: '#e9c85b',
        fontSize: 18,
        letterSpacing: 2,
        fontWeight: 'bold'
    },

    fechar: {
        color: '#fff',
        fontSize: 25
    },

    detalhesNome: {
        color: '#fff',
        fontSize: 25,
        fontWeight: '900',
        marginVertical: 10
    },

    detalhesInfo: {
        color: '#d8cddd',
        fontSize: 20,
        marginBottom: 5
    },

    frase: {
        color: '#d94bb8',
        fontWeight: 'bold',
        fontSize: 20,
        marginTop: 10,
        fontStyle: 'italic'
    },

    rodape: {
        color: '#75667f',
        fontSize: 15,
        letterSpacing: 2,
        textAlign: 'center',
        paddingVertical: 10
    },
    
    imagemStand: {
    width: 290,
    height: 400,
    resizeMode: 'contain',
    marginRight: 12
},

    

});

export default styles;
