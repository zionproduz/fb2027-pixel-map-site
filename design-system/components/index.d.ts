import type * as React from 'react';
/** Token de cor da paleta (ex.: 'azul', 'verde-bandeira') ou qualquer cor CSS. */
type Cor = 'verde'|'azul'|'amarelo'|'vermelho'|'ciano'|'roxo'|'laranja'|'verde-bandeira'|'marinho'|'azul-claro'|'branco'|'preto'|'azul-logo'|(string & {});
export interface LogoProps { versao?: 'horizontal'|'vertical'|'compacto'; cor?: Cor; largura?: number; losango?: boolean; corLosango?: Cor; sombra?: Cor; deslocamento?: number }
export declare function Logo(props: LogoProps): React.ReactElement;
export interface FormaProps { nome: 'brilho'|'losango-bandeira'|'cata-vento'|'xadrez-diagonal'|'sol'|'estrela'; cor?: Cor; largura?: number; style?: React.CSSProperties }
export declare function Forma(props: FormaProps): React.ReactElement;
export interface OrnamentoProps { cor?: Cor; largura?: number }
export declare function Ornamento(props: OrnamentoProps): React.ReactElement;
export interface FaixaProps { cor?: Cor; texto?: string; repeticoes?: number; alturaOrnamento?: number; fundo?: Cor }
export declare function Faixa(props: FaixaProps): React.ReactElement;
export interface DataProps { layout?: 'empilhada'|'linha'; cor?: Cor; corSeparador?: Cor; tamanho?: number }
export declare function Data(props: DataProps): React.ReactElement;
export interface TextoSombraProps { familia?: 'burn'|'chunk'|'relaxe'|'enligas'; tamanho?: number; cor?: Cor; sombra?: Cor; deslocamento?: number; contorno?: Cor; espessuraContorno?: number; entrelinha?: number; as?: string; style?: React.CSSProperties; children?: React.ReactNode }
export declare function TextoSombra(props: TextoSombraProps): React.ReactElement;
export interface PadraoProps { largura?: number|string; altura?: number|string; style?: React.CSSProperties }
export declare function Padrao(props: PadraoProps): React.ReactElement;
export interface TexturaProps { src: string; intensidade?: number }
export declare function Textura(props: TexturaProps): React.ReactElement|null;
export interface CapaPerfilProps { area?: string; fundo?: Cor; tinta?: Cor; acento?: Cor; largura?: number }
export declare function CapaPerfil(props: CapaPerfilProps): React.ReactElement;
export interface KeyVisualProps { variante?: 'azul-amarelo'|'azul'|'amarelo'|'roxo'; largura?: number; textura?: string; intensidadeTextura?: number }
export declare function KeyVisual(props: KeyVisualProps): React.ReactElement;
export interface CartazLinha { texto: string; familia?: 'burn'|'chunk'|'relaxe'|'enligas'; tamanho?: number; cor?: Cor; sombra?: Cor; deslocamento?: number }
export interface CartazProps { fundo?: Cor; linhas: CartazLinha[]; logo?: 'horizontal'|'vertical'; corLogo?: Cor; sombraLogo?: Cor; corData?: Cor; corSeparadorData?: Cor; moldura?: boolean; largura?: number }
export declare function Cartaz(props: CartazProps): React.ReactElement;
export interface FaixaDataProps { texto?: string; cor?: Cor; fundo?: Cor; tamanho?: number; altura?: number }
export declare function FaixaData(props: FaixaDataProps): React.ReactElement;
export interface CredencialProps { nome?: string; sobrenome?: string; funcao?: string; foto?: string; corFuncao?: Cor; corLosango?: Cor; padraoX?: number; padraoY?: number; largura?: number }
export declare function Credencial(props: CredencialProps): React.ReactElement;
export interface BottonProps { variante?: 'roxo'|'azul'|'amarelo'|'padrao'; diametro?: number }
export declare function Botton(props: BottonProps): React.ReactElement;
export interface PostLinha { texto: string; familia?: 'burn'|'chunk'|'relaxe'|'enligas'; tamanho?: number; cor?: Cor; sombra?: Cor; deslocamento?: number; rotacao?: number }
export interface PostFraseProps { linhas: PostLinha[]; sombraLogo?: Cor; corData?: Cor; data?: string; largura?: number }
export declare function PostFrase(props: PostFraseProps): React.ReactElement;
export interface PostLineupProps { linhas?: Array<string | string[]>; fundoPainel?: Cor; corData?: Cor; data?: string; largura?: number }
export declare function PostLineup(props: PostLineupProps): React.ReactElement;
export interface PostAtracaoProps { foto?: string; tom?: Cor; nome1?: string; nome2?: string; conector?: string; cor1?: Cor; cor2?: Cor; fundo?: Cor; fundoFoto?: Cor; fundoData?: Cor; data?: string; largura?: number }
export declare function PostAtracao(props: PostAtracaoProps): React.ReactElement;
declare global { interface Window { FestivalDoBrasil: { Logo: typeof Logo; Forma: typeof Forma; Ornamento: typeof Ornamento; Faixa: typeof Faixa; Data: typeof Data; TextoSombra: typeof TextoSombra; Padrao: typeof Padrao; Textura: typeof Textura; CapaPerfil: typeof CapaPerfil; KeyVisual: typeof KeyVisual; Cartaz: typeof Cartaz; FaixaData: typeof FaixaData; Credencial: typeof Credencial; Botton: typeof Botton; PostFrase: typeof PostFrase; PostLineup: typeof PostLineup; PostAtracao: typeof PostAtracao; AREAS: Record<string, [string,string,string]> } } }
