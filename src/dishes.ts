export const MENU: Record<string, string[]> = {
  Meat: ['Chapli kabab', 'Mutton karahi', 'Mutton tikka', 'Patta tikka', 'Dum pukht', 'Rosh', 'White gosht', 'Painda', 'Siri paye', 'Tawa fish', 'Chicken karahi', 'Chicken tikka', 'Shami kabab', 'Seekh kabab', 'Qeema', 'Nihari', 'Haleem', 'Chicken korma', 'Mutton korma', 'Aloo gosht', 'Palak gosht', 'Chicken jalfrezi', 'Chicken malai boti', 'Reshmi kabab', 'Bihari kabab', 'Sajji', 'Maghaz', 'Kaleji', 'Kofta curry'],
  Rice: ['Kabuli pulao', 'Bannu pulao', 'Chana mewa pulao', 'Mota chawal', 'Chicken pulao', 'Mutton pulao', 'Biryani', 'Daal chawal'],
  Bread: ['Naan', 'Roghni naan', 'Pateeri roti', 'Paratha', 'Aloo paratha', 'Makki roti', 'Halwa puri'],
  Snack: ['Mantu', 'Kachalu chaat', 'Lobia', 'Chana chaat', 'Fruit chaat', 'Samosa', 'Pakora', 'Gol gappay', 'Dahi bhalla'],
  'Fast food': ['Afghani burger', 'Anday wala burger', 'Bun kabab', 'Zinger burger', 'Pizza', 'Pasta', 'Broast', 'Fried chicken wings', 'Nuggets', 'Shawarma', 'Roll paratha', 'Chicken sandwich', 'Fries'],
  Sweet: ['Kulfi falooda', 'Peshawari ice cream', 'Thuthi kheer', 'Doodh jalebi', 'Rajjar methai', 'Mardani pera', 'Ghunzakhe', 'Gajar halwa', 'Sheer khurma', 'Zarda', 'Barfi', 'Jalebi', 'Sohan halwa', 'Gulab jamun', 'Ras malai', 'Rabri', 'Suji halwa', 'Custard'],
  Drink: ['Qehwa', 'Sheer chai', 'Chai', 'Lassi', 'Cold drink', 'Rooh Afza', 'Mint margarita'],
  'Vegetable and daal': ['Daal mash', 'Daal chana', 'Mix sabzi', 'Aloo palak', 'Bhindi', 'Saag', 'Karela', 'Aloo gobi', 'Kari pakora'],
}

export const ALL_DISHES = Object.entries(MENU).flatMap(([category, list]) => list.map((name) => ({ name, category })))

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
