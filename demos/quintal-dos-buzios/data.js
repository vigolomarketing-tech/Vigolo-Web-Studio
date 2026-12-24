/* QUINTAL DOS BÚZIOS · demo de Vigolo Web Studio. Todo lo editable está acá (o en panel.html). */
const CONFIG = {
  nome: 'Quintal dos Búzios',
  whatsapp: '5522997065103',
  endereco: 'Rua da Paz, 12, Armação dos Búzios',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Quintal%20dos%20B%C3%BAzios%20Rua%20da%20Paz%2012%20Arma%C3%A7%C3%A3o%20dos%20B%C3%BAzios',
  instagram: 'https://www.instagram.com/quintaldosbuziosrest/', // PENDIENTE CLIENTE: confirmar usuario
  dias: [3, 4, 5, 6, 0], abre: 11.5, fecha: 17, // quarta a domingo, 11h30 às 17h
};
// preco: PENDIENTE CLIENTE. Vacío = no se muestra. Se carga desde el panel.
const PRATOS = [
  { id: 'camarao', preco: '', pt: ['Moqueca capixaba ao molho de camarão', 'Arroz, pirão, batata frita e farofa de dendê'], es: ['Moqueca capixaba con salsa de camarones', 'Arroz, pirão, papas fritas y farofa de dendê'], en: ['Capixaba moqueca with shrimp sauce', 'Rice, pirão, fries and dendê farofa'] },
  { id: 'moqueca', preco: '', pt: ['Moqueca capixaba', 'Arroz, pirão, batata frita e farofa de dendê'], es: ['Moqueca capixaba', 'Arroz, pirão, papas fritas y farofa de dendê'], en: ['Capixaba moqueca', 'Rice, pirão, fries and dendê farofa'] },
  { id: 'napolitano', preco: '', pt: ['Filé de peixe napolitano', 'Muçarela e molho cremoso, com arroz, batata frita e salada'], es: ['Filet de pescado a la napolitana', 'Muzzarella y salsa cremosa, con arroz, papas fritas y ensalada'], en: ['Neapolitan fish fillet', 'Mozzarella and creamy sauce, with rice, fries and salad'] },
  { id: 'peixe', preco: '', pt: ['Filé de peixe ao molho de camarão', 'Arroz, pirão ou feijão, farofa, batata frita e salada'], es: ['Filet de pescado con salsa de camarones', 'Arroz, pirão o porotos, farofa, papas fritas y ensalada'], en: ['Fish fillet with shrimp sauce', 'Rice, pirão or beans, farofa, fries and salad'] },
  { id: 'churrasco', preco: '', pt: ['Churrasco misto', 'Contrafilé, frango e calabresa na chapa'], es: ['Parrillada mixta', 'Bife, pollo y calabresa a la plancha'], en: ['Mixed grill', 'Sirloin, chicken and calabresa sausage'] },
  { id: 'pastel', preco: '', pt: ['Pastel', 'Frito na hora'], es: ['Pastel brasileño', 'Frito en el momento'], en: ['Brazilian pastel', 'Fried to order'] },
];
const TXT = {
  pt: { h: 'Comida de casa, no fundo do quintal', cta: 'Reservar mesa', menu: 'Cardápio', escolher: 'Toque nos pratos que você quer provar.', reservar: 'Reservar', com: 'Reservar com', aberto: 'Aberto agora', fechado: 'Fechado agora', horario: 'Quarta a domingo, das 11h30 às 17h', chegar: 'Como chegar', onde: 'Fica no fim da rua', msg: 'Oi! Quero reservar uma mesa no Quintal dos Búzios.', quero: 'Queremos provar:', f: ['Entra, a casa é sua.', 'Moqueca na panela de barro.', 'Peixe napolitano, feito na hora.', 'Churrasco misto na chapa.'], demo: 'Site demonstrativo criado por' },
  es: { h: 'Comida casera, al fondo del patio', cta: 'Reservar mesa', menu: 'Carta', escolher: 'Tocá los platos que querés probar.', reservar: 'Reservar', com: 'Reservar con', aberto: 'Abierto ahora', fechado: 'Cerrado ahora', horario: 'Miércoles a domingo, de 11:30 a 17', chegar: 'Cómo llegar', onde: 'Está al final de la calle', msg: '¡Hola! Quiero reservar una mesa en Quintal dos Búzios.', quero: 'Queremos probar:', f: ['Pasá, estás en tu casa.', 'Moqueca en olla de barro.', 'Pescado a la napolitana, hecho en el momento.', 'Parrillada mixta a la plancha.'], demo: 'Sitio de demostración creado por' },
  en: { h: 'Home cooking, out in the backyard', cta: 'Book a table', menu: 'Menu', escolher: 'Tap the dishes you want to try.', reservar: 'Book', com: 'Book with', aberto: 'Open now', fechado: 'Closed now', horario: 'Wednesday to Sunday, 11:30 am to 5 pm', chegar: 'Get directions', onde: 'At the end of the street', msg: 'Hi! I would like to book a table at Quintal dos Búzios.', quero: 'We want to try:', f: ['Come in, make yourself at home.', 'Moqueca in a clay pot.', 'Neapolitan fish, made to order.', 'Mixed grill, straight off the plate.'], demo: 'Demo website created by' },
};
// Lo que se cambia en panel.html queda guardado en este navegador (en la versión final va a una base de datos).
try { const g = JSON.parse(localStorage.getItem('quintal') || '{}'); for (const p of PRATOS) if (g[p.id]) { if (g[p.id].preco != null) p.preco = g[p.id].preco; if (g[p.id].nome) p.pt[0] = g[p.id].nome; p.foto = g[p.id].foto; p.off = g[p.id].off; } } catch (e) {}
