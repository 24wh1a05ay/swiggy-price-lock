// SIMULATED DATA: fictional restaurants and prices, not Swiggy listings.
// [id,name,rating,etaMin,delivery,platform,restaurantDiscount%,coupons]
export const restaurants=[
['r1','Nawab Dum House',4.4,32,20,5,0,['STUDENT10','SAVE30']],['r2','Green Leaf Biryani',4.2,28,15,5,5,['STUDENT10']],
['r3','Paneer Project',4.3,25,18,6,0,['STUDENT10','FREEDEL']],['r4','Amma’s Thali',4.6,35,12,4,0,['STUDENT10']],
['r5','Campus Mess Co.',4.1,30,10,4,0,['STUDENT10','SAVE30']],['r6','Dosa Junction',4.5,22,14,5,0,['STUDENT10']],
['r7','Idli Express',4.3,18,10,3,0,[]],['r8','Bun Theory',4.0,27,25,6,10,['SAVE30','FREEDEL']],
['r9','Slice Hostel',4.2,38,30,7,15,['SAVE30','FREEDEL']],['r10','Toast & Co.',3.9,20,15,5,0,['STUDENT10']],
['r11','Wok Adda',4.1,29,22,5,5,['STUDENT10','FREEDEL']],['r12','Chai Tapri',4.4,15,12,3,0,[]]
].map(([id,name,rating,eta,delivery,platform,off,coupons])=>({id,name,rating,eta,delivery,platform,off,coupons}));
const U=id=>`https://images.unsplash.com/photo-${id}?w=500&q=70&fit=crop`;
// [id,restaurant,name,price,veg,category,portion(1-3),servingInfo,image,emoji]
export const meals=[
['m1','r1','Chicken Biryani',119,0,'Biryani',3,'450 g','1563379091339-03b21ab4a4f8','🍛'],
['m2','r2','Veg Biryani',109,1,'Biryani',3,'450 g','1589302168068-964664d93dc0','🍛'],
['m3','r3','Paneer Rice Bowl',139,1,'Meals',2,'380 g','1512058564366-18510be2db19','🥘'],
['m4','r4','Veg Thali',99,1,'Meals',3,'Rice, 2 roti, 3 curries','1546833999-b9f581a1996d','🍱'],
['m5','r5','Chicken Meals',149,0,'Meals',3,'Rice, curry, 2 roti','1585937421612-70a008356fbe','🍗'],
['m6','r6','Masala Dosa',79,1,'South Indian',2,'1 large dosa','1668236543090-82eba5ee5976','🥞'],
['m7','r7','Idli Combo',65,1,'South Indian',2,'4 idli, 1 vada','1589301760014-d929f3979dbc','🍘'],
['m8','r8','Chicken Burger Combo',179,0,'Burgers',2,'Burger, fries, drink','1568901346375-23c9450c58cd','🍔'],
['m9','r9','Farmhouse Pizza',229,1,'Pizza',2,'9 inch','1513104890138-7c749659a591','🍕'],
['m10','r10','Veg Grilled Sandwich',89,1,'Snacks',1,'2 halves','1528735602780-2552fd46c7af','🥪'],
['m11','r11','Egg Fried Rice',115,0,'Meals',2,'400 g','1603133872878-684f208fb84b','🍚'],
['m12','r12','Samosa Snack Box',59,1,'Snacks',1,'3 samosas','1601050690597-df0568f70950','🥟'],
['s1','r1','Raita',25,1,'Sides',1,'150 ml','','🥣'],['s4','r4','Gulab Jamun',30,1,'Sides',1,'2 pieces','','🍡'],
['s6','r6','Filter Coffee',30,1,'Sides',1,'150 ml','','☕'],['s12','r12','Masala Chai',20,1,'Sides',1,'150 ml','','🍵']
].map(([id,rid,name,price,veg,category,portion,serving,img,emoji])=>({id,rid,name,price,veg:!!veg,category,portion,serving,image:img&&U(img),emoji}));
export const coupons={STUDENT10:{min:99,off:()=>10},SAVE30:{min:199,off:()=>30},FREEDEL:{min:179,off:r=>r.delivery}};
