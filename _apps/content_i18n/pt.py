from qibla import TABLE, deg

SETWALL = ('Como colocar um papel de parede no iPhone?', 'Salve a imagem no app Fotos. Depois abra Ajustes, toque em Imagem de Fundo, em Adicionar Nova Imagem de Fundo, escolha Fotos e selecione a imagem. O iOS não deixa nenhum app trocar o papel de parede sozinho.')
PICTURES = [
 ('O app é gratuito?', 'Em parte. Navegar, buscar e salvar favoritos é grátis, e todo dia você pode abrir, ver a prévia e salvar 12 imagens de graça. As outras imagens precisam da assinatura opcional. A App Store mostra o preço atual no seu país.'),
 ('As imagens cabem na tela do meu iPhone?', 'Sim. O app corta cada imagem no tamanho exato em pixels do seu iPhone, em volta do motivo principal. Você não precisa ampliar nem mover nada.'),
 ('De onde vêm as imagens?', 'Das coleções de acesso aberto do Cleveland Museum of Art (obras CC0) e da National Gallery of Art, em Washington, que permitem o uso livre dessas imagens. Os museus não são parceiros do app.'),
 ('Em quais aparelhos funciona?', 'No iPhone e no iPad com iOS 15 ou posterior.')]

TABLE['pt'] = ('Direção da qibla por cidade', 'Cidade', 'Graus a partir do norte', 'Direção', 'Os graus são contados a partir do norte geográfico, no sentido horário.', ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'],
 {'São Paulo': (-23.551, -46.633), 'Rio de Janeiro': (-22.907, -43.173), 'Brasília': (-15.794, -47.882), 'Belo Horizonte': (-19.917, -43.934), 'Curitiba': (-25.429, -49.267), 'Foz do Iguaçu': (-25.516, -54.585), 'Porto Alegre': (-30.035, -51.217), 'Salvador': (-12.971, -38.501), 'Recife': (-8.054, -34.881), 'Fortaleza': (-3.732, -38.527), 'Manaus': (-3.119, -60.022), 'Lisboa': (38.722, -9.139), 'Porto': (41.158, -8.629)})
QIBLA = ('Bússola Qibla para iPhone: direção de Meca', 'Bússola qibla grátis para iPhone e iPad: a direção da Caaba a partir de onde você está, uma dua por dia, tasbih digital e graus para 13 cidades.', 'Bússola Qibla: Direção Meca',
 'A Bússola Qibla mostra a direção da Caaba, em Meca, a partir do lugar onde você está. O app calcula o ângulo pela sua localização e mostra a Caaba na bússola.',
 ['Bússola qibla de acordo com a sua localização', 'Uma dua do Alcorão por dia, com tradução', 'Tasbih digital para o dhikr depois da oração e para os seus próprios dhikr', 'Notificações com o versículo do dia e lembretes de dhikr', 'Grátis, com anúncios. Não precisa de conta'],
 [('Como encontro a qibla com o iPhone?', 'Abra a Bússola Qibla e permita o acesso à sua localização. Segure o iPhone na horizontal, paralelo ao chão, e gire até a seta apontar para a Caaba. A parte de cima do telefone indica então a qibla.'),
  ('Para que lado fica Meca no Brasil?', f'Entre o leste e o nordeste. A partir do norte geográfico, a qibla fica a cerca de {deg("pt", "São Paulo")}° em São Paulo, {deg("pt", "Rio de Janeiro")}° no Rio de Janeiro e {deg("pt", "Foz do Iguaçu")}° em Foz do Iguaçu. Em Lisboa são cerca de {deg("pt", "Lisboa")}°.'),
  ('Por que dois apps de qibla mostram direções um pouco diferentes?', 'A bússola do telefone mede o norte magnético, que na maioria dos lugares difere alguns graus do norte geográfico. Metal, ímãs, capas magnéticas e aparelhos elétricos aumentam o erro. Mantenha o telefone longe deles, calibre fazendo um 8 no ar e, se puder, compare com uma mesquita.'),
  ('O app precisa de internet?', 'Sim. Ele precisa de conexão com a internet e de acesso à sua localização.'),
  ('A Bússola Qibla é grátis?', 'Sim. O download é gratuito e o app mostra anúncios.'),
  ('O app mostra os horários das orações?', 'Não. Para os horários, use o app “Horário Oração: Alcorão, Qibla”, do mesmo desenvolvedor, que também tem uma bússola qibla.')])

MECCA = ('Bússola Qibla: seta verde na direção de Meca no iPhone', 'Ache a qibla com o iPhone: gire até a seta ficar verde e o telefone vibrar. Uma tela só, sem conta, grátis com anúncios.',
 'Bússola Qibla: Meca Direção', 'Uma tela, uma seta. Gire com o telefone na mão: quando você fica de frente para a Caaba, a seta fica verde e o telefone vibra. Assim você acha a direção sem ler números.',
 ['A seta fica verde quando você está de frente para a qibla', 'O telefone vibra no mesmo momento', 'Símbolo da Caaba no anel da bússola', 'Sem conta e sem ajustes para aprender', 'Grátis, com anúncios'],
 [('Como acho a qibla com este app?', 'Permita o acesso à localização, segure o telefone na horizontal e gire devagar. Pare quando a seta estiver verde e o telefone vibrar.'),
  ('A seta não fica verde. O que eu faço?', 'Tire a capa magnética, afaste-se de metal e incline o telefone em todas as direções por alguns segundos para calibrar a bússola. Em países a leste de Meca, como Paquistão, Índia e Indonésia, a seta da versão 1.0.4 continua escura e o telefone não vibra. Nesse caso, gire até o símbolo da Caaba ficar no alto ou use nosso outro app, Bússola Qibla: Direção Meca.'),
  ('A direção é exata?', 'A versão 1.0.4 mede a partir do norte magnético e não corrige a diferença para o norte geográfico. Essa diferença é de cerca de 1 grau em Londres, 6 em Istambul e 12 em Nova York. A seta fica verde até 9 graus para cada lado. Nosso outro app, Bússola Qibla: Direção Meca, usa o norte geográfico.'),
  ('Por que o app pede a minha localização?', 'A direção da Caaba é diferente em cada lugar. O app precisa saber onde você está para fazer o cálculo.'),
  ('Existe um app que mostra também a qibla em graus?', 'Sim, a Bússola Qibla: Direção Meca. A página dela traz os graus para cidades do Brasil e de Portugal.')])

RADIO = ('Yagia Radio: ouça rádio e descubra o nome da música', 'Rádios FM e AM ao vivo por país e gênero. Descubra o nome da música que está tocando, use o CarPlay e o timer para dormir. Para iPhone e iPad.',
 'Yagia Radio: rádio ao vivo que reconhece músicas', 'O Yagia Radio toca pela internet mais de 30.000 estações FM e AM de mais de 180 países. Gostou de uma música? Com um toque você vê o nome e o artista sem sair da estação.',
 ['Estações por país e por gênero', 'Reconhecimento de músicas no rádio ao vivo', 'Compatível com Apple CarPlay', 'Timer para dormir que para a transmissão', 'Favoritos e busca rápida de estações'],
 [('Como descobrir o nome da música que está tocando no rádio?', 'Abra a estação no Yagia Radio e toque no botão de identificar música. O app ouve a transmissão e mostra o título e o artista quando encontra uma correspondência.'),
  ('O Yagia Radio funciona com o CarPlay?', 'Sim. Você pode escolher e ouvir estações na tela do CarPlay.'),
  ('Preciso de internet?', 'Sim. As estações chegam pela internet, por Wi-Fi ou dados móveis. O app não usa antena FM.'),
  ('O rádio pode desligar sozinho à noite?', 'Sim. Ative o timer para dormir e a transmissão para no tempo que você escolher.'),
  ('O Yagia Radio é grátis?', 'O download é gratuito, e ouvir com o app aberto é grátis, com anúncios. O Yagia Radio Pro é uma assinatura com renovação automática que tira os anúncios e mantém o rádio tocando em segundo plano. A App Store mostra o preço atual no seu país.')])

TAFSIR = ('App do Alcorão para iPhone: ler, ouvir e abrir o tafsir', 'Leia o Alcorão por surata, juz, hizb ou manzil, ouça suratas inteiras e abra o tafsir de um versículo. Com tradução em português, para iPhone e iPad.',
 'Alcorão: Ler, Ouvir e Tafsir', 'O app abre o Alcorão inteiro no iPhone e no iPad: o texto árabe com a tradução que você escolher, a recitação do recitador de sua preferência e o tafsir do versículo que você está lendo.',
 ['Leitura por surata, juz, hizb ou manzil, ou direto em um versículo', 'Lista dos versículos de prostração (sajda)', 'Busca no texto e retomada de onde você parou', 'Ouça uma surata ou um juz inteiro', '118 traduções em 48 idiomas para escolher (janeiro de 2027)', 'Tafsir ao lado do versículo', 'App em português'],
 [('Como ler o Alcorão em português no iPhone?', 'Abra uma surata e escolha uma tradução em português nos ajustes. O texto árabe e a tradução aparecem juntos, versículo por versículo.'),
  ('Posso ouvir um juz inteiro?', 'Sim. Escolha o juz e inicie a recitação. Você também pode ouvir uma surata inteira ou um só versículo, e trocar de recitador.'),
  ('Tem tafsir em português?', 'Não. O tafsir existe, por exemplo, em árabe, inglês e espanhol, mas não em português. Em português há a tradução do Alcorão.'),
  ('Qual é a diferença entre juz, hizb e manzil?', 'São formas de dividir o Alcorão para a leitura: 30 juz, 60 hizb (dois em cada juz) e 7 manzil. Com um juz por dia você termina o Alcorão em um mês; com um manzil por dia, em uma semana.'),
  ('O app precisa de internet?', 'Sim. Os textos, as recitações e o tafsir são carregados pela internet.'),
  ('O app é gratuito?', 'Sim, com anúncios. Uma assinatura opcional tira os anúncios. A App Store mostra o preço atual no seu país.')])

WALL4K = ('Papel de parede de arte para iPhone: flores e pinturas', 'Mais de 12.800 pinturas, flores e paisagens como papel de parede para iPhone, no tamanho da sua tela. 12 imagens grátis por dia e busca por artista.',
 'Papéis de parede de arte para a Tela Bloqueada do iPhone', 'O app transforma mais de 12.800 obras de museu em papéis de parede para iPhone: flores, paisagens e pinturas de artistas como Claude Monet e Vincent van Gogh. Cada imagem é cortada no tamanho exato da sua tela.',
 ['Mais de 12.800 pinturas, flores, paisagens, animais e estampas', '12 imagens grátis por dia', 'Busca por artista ou título, por exemplo Monet ou Van Gogh', 'Prévia da Tela Bloqueada com hora e data antes de salvar', 'Favoritos em um só lugar'],
 [SETWALL] + PICTURES)

ANIME = ('Papel de parede japonês para iPhone: ukiyo-e e samurais', 'Gravuras ukiyo-e, samurais, kabuki, ondas e cerejeiras em flor como papel de parede para iPhone, no tamanho da sua tela. 12 imagens grátis por dia.',
 'Arte japonesa como papel de parede no iPhone', 'Quase 600 obras japonesas de artistas como Utagawa Hiroshige, Katsushika Hokusai e Ohara Koson, cortadas no tamanho exato da tela do seu iPhone. O app inclui ainda mais de 12.800 outras pinturas e gravuras.',
 ['Gravuras ukiyo-e, samurais, atores de kabuki, pássaros e flores', '12 imagens grátis por dia', 'Busca por artista ou título, por exemplo Hiroshige', 'Prévia da Tela Bloqueada com hora e data', 'Favoritos em um só lugar'],
 [('O que é ukiyo-e?', 'Ukiyo-e são gravuras em madeira e pinturas japonesas dos séculos XVII a XIX. Elas mostram atores, samurais, paisagens, pássaros e flores. Hokusai e Hiroshige são os artistas mais conhecidos.'), SETWALL] + PICTURES)

VIB2 = ('Massageador para iPhone: vibração forte com 16 padrões', 'O iPhone vira um massageador de mão: 16 padrões de vibração, controle de velocidade e um ritmo seu, gravado ao pressionar a tela.',
 'Massageador: Vibração Do Corpo', 'O app faz o iPhone vibrar sem parar em um dos 16 padrões. Ajuste a velocidade com um controle deslizante ou segure a tela para gravar um ritmo seu.',
 ['16 padrões de vibração prontos', 'Controle de velocidade', 'Grave e salve um padrão seu de até 15 segundos', 'Funciona no iPhone com iOS 15 ou posterior'],
 [('Como faço para o iPhone vibrar sem parar?', 'Abra o app, escolha um padrão e toque no botão de iniciar. O telefone vibra até você parar.'),
  ('Como gravo meu próprio padrão de vibração?', 'Segure a tela para cada vibração e solte para cada pausa, por até 15 segundos. Depois salve o padrão.'),
  ('Por que meu iPhone não vibra?', 'Veja em Ajustes > Acessibilidade > Toque se a opção Vibração está ativada. Uma capa grossa deixa a vibração mais fraca.'),
  ('É um aparelho médico?', 'Não. Ele serve só para relaxar e não trata nenhum problema de saúde.'),
  ('Quanto custa?', 'O download é gratuito. O app vende uma assinatura semanal ou mensal. A App Store mostra o preço atual no seu país.')])
