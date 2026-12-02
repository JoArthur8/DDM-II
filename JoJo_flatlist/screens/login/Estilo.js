
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#100b19',
        justifyContent: 'center',
        paddingHorizontal: 28,
        paddingVertical: 45
    },

    decoracaoSuperior: {
        alignItems: 'center',
        marginTop: 10
    },

    simbolo: {
        color: '#e9c85b',
        fontSize: 35
    },

    linha: {
        color: '#69416f',
        marginTop: 8,
        fontSize: 13
    },

    conteudo: {
        width: '100%',
        alignSelf: 'center'
    },

    organizacao: {
        color: '#e9c85b',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 4,
        textAlign: 'center',
        marginBottom: 20
    },

    titulo: {
        color: '#fff',
        fontSize: 58,
        fontWeight: '900',
        textAlign: 'center',
        letterSpacing: 8,
        lineHeight: 62
    },

    tituloDestaque: {
        color: '#d94bb8',
        fontSize: 58,
        fontWeight: '900',
        textAlign: 'center',
        letterSpacing: 5,
        lineHeight: 62
    },

    subtitulo: {
        color: '#a99bb7',
        fontSize: 9,
        letterSpacing: 3,
        textAlign: 'center',
        marginTop: 12
    },

    divisor: {
        height: 2,
        backgroundColor: '#e9c85b',
        marginVertical: 28
    },

    mensagem: {
        color: '#d8cddd',
        fontSize: 11,
        lineHeight: 20,
        letterSpacing: 1.5,
        textAlign: 'center',
        marginBottom: 25
    },

    label: {
        color: '#e9c85b',
        fontSize: 20,
        fontWeight: 'bold',
        letterSpacing: 2,
        marginBottom: 9,
        marginTop: 12
    },

    input: {
        backgroundColor: '#21172e',
        borderWidth: 1,
        borderColor: '#69416f',
        color: '#fff',
        padding: 15,
        borderRadius: 3,
        fontSize: 23
    },

    senhaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#21172e',
        borderWidth: 1,
        borderColor: '#69416f',
        borderRadius: 3,
        paddingRight: 12
    },

    inputSenha: {
        flex: 1,
        color: '#fff',
        padding: 15,
        fontSize: 23
    },

    mostrarSenha: {
        color: '#d94bb8',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1
    },

    botao: {
        backgroundColor: '#e9c85b',
        padding: 17,
        alignItems: 'center',
        marginTop: 28,
        borderRadius: 3,
        width:210
    },

    textoBotao: {
        color: '#171020',
        fontWeight: '900',
        fontSize: 20,
        letterSpacing: 2
    },

    aviso: {
        color: '#887991',
        fontSize: 15,
        textAlign: 'center',
        letterSpacing: 1,
        marginTop: 18
    },

    decoracaoInferior: {
        alignItems: 'center'
    },

    frase: {
        color: '#d94bb8',
        fontSize: 24,
        fontWeight: 'bold',
        fontStyle: 'italic',
        letterSpacing: 2
    },

    rodape: {
        color: '#75667f',
        fontSize: 15,
        letterSpacing: 3,
        marginTop: 10
    }

});

export default styles;
