
import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    TextInput,
    FlatList,
    TouchableOpacity,
    Alert
} from 'react-native';

import styles from './Estilo.js';
import { alternarFavorito, filtrarStands } from './funcaoHome.js';

export default function Home({ navigation }) {

    const [pesquisa, setPesquisa] = useState('');
    const [favoritos, setFavoritos] = useState([]);
    const [mostrarFavoritos, setMostrarFavoritos] = useState(false);
    const [selecionado, setSelecionado] = useState(null);

    const stands = [
        {
            id: '1',
            
            nome: 'STAR PLATINUM',
            usuario: 'Jotaro Kujo',
            poder: 'Força e velocidade extraordinárias',
            tipo: 'CLOSE RANGE',
            habilidade: 'ORA ORA ORA!',
             imagem:'https://i.pinimg.com/736x/1b/85/14/1b85145c11388abae152601ab1076ad8.jpg'
      
        },
        {
            id: '2',
            nome: 'THE WORLD',
            usuario: 'Dio Brando',
            poder: 'Capacidade de parar o tempo',
            tipo: 'CLOSE RANGE',
            habilidade: 'ZA WARUDO!',
            imagem:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZRaSln9LIsYMJtz8pPnTIxgPx1CDkzWNWHhgWgJ_ePRZgDm0X71D9oaA&s=10'
            
        },
        {
            id: '3',
            nome: 'GOLD EXPERIENCE',
            usuario: 'Giorno Giovanna',
            poder: 'Transformar objetos em seres vivos',
            tipo: 'CLOSE RANGE',
            habilidade: 'MUDA MUDA!',
             imagem:'https://www.wallpaperalchemy.com/storage/wallpapers/2002/giorno-giovanna-golden-wind-4k-wallpaper.jpg'
      
        },
        {
            id: '4',
            nome: 'CRAZY DIAMOND',
            usuario: 'Josuke Higashikata',
            poder: 'Restaurar objetos e pessoas',
            tipo: 'CLOSE RANGE',
            habilidade: 'DORARARA!',
             imagem:'https://i.pinimg.com/736x/e6/d7/d9/e6d7d9e762612425599dd21d2af280f2.jpg'
      
        },
        {
            id: '5',
            nome: 'SILVER CHARIOT',
            usuario: 'Jean Pierre Polnareff',
            poder: 'Velocidade e habilidade com espada',
            tipo: 'CLOSE RANGE',
            habilidade: 'HORA!',
             imagem:'https://i.pinimg.com/736x/48/c3/d1/48c3d1207fb79e430cb388840acf417e.jpg'
      
        }
    ];

    const listaFiltrada = filtrarStands(
        stands,
        pesquisa,
        favoritos,
        mostrarFavoritos
    );

    function clicarFavorito(id) {
        setFavoritos(prev => alternarFavorito(prev, id));
    }

    function renderizarStand({ item, index }) {
        const favorito = favoritos.includes(item.id);
        const ativo = selecionado?.id === item.id;

        return (
            <TouchableOpacity
                style={[
                    styles.card,
                    ativo && styles.cardAtivo
                ]}
                onPress={() => setSelecionado(item)}
                activeOpacity={0.8}
            >
                <View style={styles.numeroCard}>
                    <Text style={styles.numeroTexto}>
                        0{index + 1}
                    </Text>
                     
                </View>
                 <View>
                        <Image source={{ uri: item.imagem }}style={styles.imagemStand}/>
                </View>
                <View style={styles.cardConteudo}>
                   
               
                    <Text style={styles.tipoStand}>{item.tipo}</Text>

                   

                    <Text style={styles.nomeStand}>
                        {item.nome}
                    </Text>

                    <Text style={styles.usuarioStand}>
                        USUÁRIO: {item.usuario}
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={() => clicarFavorito(item.id)}
                    style={styles.favorito}
                >
                    <Text style={styles.estrela}>
                        {favorito ? '★' : '☆'}
                    </Text>
                </TouchableOpacity>
            </TouchableOpacity>
        );
    }

    return (
        <View style={styles.container}>

            <View style={styles.topo}>
                <Text style={styles.marca}>SPEEDWAGON FOUNDATION</Text>

                <Text style={styles.titulo}>
                    STAND
                </Text>

                <Text style={styles.tituloDestaque}>
                    ARCHIVE.
                </Text>

                <Text style={styles.descricao}>
                    BANCO DE DADOS DE HABILIDADES ESPECIAIS
                </Text>
            </View>

            <View style={styles.linhaDecorativa} />

            <Text style={styles.labelPesquisa}>
                PESQUISAR REGISTRO
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Digite o nome de um Stand..."
                placeholderTextColor="#9d91aa"
                value={pesquisa}
                onChangeText={setPesquisa}
            />

            <View style={styles.filtros}>
                <TouchableOpacity
                    style={[
                        styles.filtroBotao,
                        !mostrarFavoritos && styles.filtroAtivo
                    ]}
                    onPress={() => setMostrarFavoritos(false)}
                >
                    <Text style={[
                        styles.filtroTexto,
                        !mostrarFavoritos && styles.filtroTextoAtivo
                    ]}>
                        TODOS OS STANDS
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.filtroBotao,
                        mostrarFavoritos && styles.filtroAtivo
                    ]}
                    onPress={() => setMostrarFavoritos(true)}
                >
                    <Text style={[
                        styles.filtroTexto,
                        mostrarFavoritos && styles.filtroTextoAtivo
                    ]}>
                        ★ FAVORITOS
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.cabecalhoLista}>
                <Text style={styles.tituloLista}>REGISTROS</Text>
                <Text style={styles.contador}>
                    {listaFiltrada.length} ENCONTRADOS
                </Text>
            </View>

            <FlatList
                data={listaFiltrada}
                keyExtractor={(item) => item.id}
                renderItem={renderizarStand}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <Text style={styles.vazio}>
                        NENHUM REGISTRO ENCONTRADO.
                    </Text>
                }
            />

            {selecionado && (
                <View style={styles.detalhes}>
                    <View style={styles.detalhesTopo}>
                        <Text style={styles.detalhesLabel}>
                            ARQUIVO SELECIONADO
                        </Text>

                        <TouchableOpacity
                            onPress={() => setSelecionado(null)}
                        >
                            <Text style={styles.fechar}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.detalhesNome}>
                        {selecionado.nome}
                    </Text>

                    <Text style={styles.detalhesInfo}>
                        USUÁRIO: {selecionado.usuario}
                    </Text>

                    <Text style={styles.detalhesInfo}>
                        HABILIDADE: {selecionado.poder}
                    </Text>

                    <Text style={styles.frase}>
                        "{selecionado.habilidade}"
                    </Text>
                </View>
            )}

            <Text style={styles.rodape}>
                Loren Ipsum da Silva Rodrigues 3ºC
            </Text>

        </View>
    );
}
