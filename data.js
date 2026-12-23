// Nội dung của app: món ăn, hướng dẫn dinh dưỡng, kiến thức mỗi ngày. Sửa chữ ở đây, không cần đụng app.js.
// Món: [id, tên, loại, phút, chất, dị ứng, nguyên liệu cho 2 người "tên,số,đơn vị;...", các bước "a|b", ghi chú]
const NUT={dam:'Đạm',sat:'Sắt',fol:'Folate',o3:'Omega-3',ca:'Canxi',xo:'Chất xơ'};
const ALG={ca:'Cá',tom:'Tôm, hải sản có vỏ',trung:'Trứng',sua:'Sữa',hat:'Đậu phộng, các loại hạt',nanh:'Đậu nành',mi:'Lúa mì',bo:'Thịt bò'};
const KIND={sang:'Bữa sáng',man:'Món mặn',canh:'Canh và rau',phu:'Bữa phụ'};
const RECIPES=[
['s1','Cháo yến mạch thịt bằm bí đỏ','sang',20,'dam xo','','yến mạch,80,g;thịt nạc heo xay,80,g;bí đỏ,200,g;hành lá,2,nhánh;nước mắm,2,muỗng cà phê','Bí đỏ gọt vỏ, cắt hạt lựu nhỏ.|Xào thịt với chút dầu đến khi chín hết phần hồng.|Cho bí và 700 ml nước vào, nấu 8 phút tới khi bí mềm.|Thêm yến mạch, khuấy 4 phút cho sánh.|Nêm nước mắm, rắc hành lá.',''],
['s2','Phở bò chín nhà nấu nhanh','sang',30,'dam sat','bo','bánh phở tươi,300,g;thịt bắp bò,120,g;hành tây,1,củ;gừng,1,nhánh;hoa hồi,2,cái;rau thơm,1,nắm;nước mắm,1,muỗng canh','Nướng sơ hành tây và gừng cho thơm.|Thái thịt mỏng, nấu với 1,2 lít nước, hành, gừng, hoa hồi khoảng 25 phút cho thịt chín mềm.|Nêm nước mắm, vớt bọt.|Trụng bánh phở, xếp thịt chín, chan nước đang sôi.|Rau thơm rửa kỹ rồi mới ăn kèm.','Chọn thịt chín, không ăn tái.'],
['s3','Bánh mì nguyên cám trứng chín và bơ','sang',12,'dam fol xo','trung mi','bánh mì nguyên cám,4,lát;trứng gà,2,quả;bơ sáp,1,quả;cà chua,1,quả;chanh,0.5,quả','Luộc trứng 10 phút cho lòng đỏ chín hẳn.|Nghiền bơ với chút chanh và tiêu.|Nướng bánh mì, phết bơ.|Xếp cà chua và trứng thái lát lên trên.',''],
['s4','Bún cá lóc nấu cà chua thì là','sang',35,'dam','ca','bún tươi,300,g;phi lê cá lóc,150,g;cà chua,3,quả;thì là,1,nắm;hành lá,3,nhánh;nước mắm,1,muỗng canh','Ướp cá với nước mắm và tiêu 10 phút.|Áp chảo cá mỗi mặt 3 phút.|Xào cà chua cho mềm, thêm 1 lít nước, đun sôi.|Thả cá vào nấu thêm 5 phút tới khi thịt cá trắng đục, dễ tách.|Thêm thì là, hành, chan lên bún.',''],
['s5','Xôi đậu xanh trứng cuộn','sang',40,'dam fol','trung','gạo nếp,150,g;đậu xanh không vỏ,80,g;trứng gà,2,quả;hành lá,2,nhánh','Ngâm nếp và đậu xanh từ tối hôm trước.|Trộn với chút muối, hấp 25 đến 30 phút cho mềm.|Đánh trứng với hành, tráng mỏng, lật mặt cho chín hẳn, cuộn lại.|Cắt trứng, ăn kèm xôi.','Xôi khá no, ăn một chén vừa là đủ.'],
['s6','Miến gà nấm hương','sang',35,'dam','','miến dong,100,g;đùi gà bỏ da,160,g;nấm hương khô,6,cái;cà rốt,1,củ;hành lá,3,nhánh;nước mắm,1,muỗng canh','Ngâm nấm 20 phút, rửa sạch.|Luộc gà với 1,2 lít nước khoảng 20 phút, chích thử thấy nước trong là chín.|Vớt gà, xé sợi. Cho nấm và cà rốt vào nồi nấu 5 phút.|Trụng miến, xếp gà, chan nước dùng.',''],
['s7','Yến mạch sữa chuối hạt chia','sang',8,'ca xo','sua hat','yến mạch,80,g;sữa tươi ít béo tiệt trùng không đường,400,ml;chuối,2,quả;hạt chia,2,muỗng cà phê;óc chó,30,g','Đun yến mạch với sữa ở lửa nhỏ 5 phút, khuấy đều.|Tắt bếp, trộn hạt chia, để 2 phút cho nở.|Xếp chuối cắt lát và óc chó lên trên.',''],
['s8','Bánh cuốn thịt nấm mộc nhĩ','sang',40,'dam','','bánh tráng mỏng,10,cái;thịt nạc heo xay,100,g;mộc nhĩ,10,g;hành tây,0.5,củ;rau thơm,1,nắm;nước mắm,1,muỗng canh','Ngâm mộc nhĩ, băm nhỏ. Xào chín với thịt và hành tây.|Nhúng nhanh bánh tráng qua nước ấm cho mềm.|Cuốn nhân, xếp vào xửng, hấp 4 phút.|Ăn với nước mắm pha loãng và rau thơm rửa kỹ.','Bản làm nhanh bằng bánh tráng, không cần tráng bột.'],
['s9','Cháo cá basa cà rốt','sang',35,'dam','ca','gạo,80,g;phi lê cá basa,140,g;cà rốt,1,củ;gừng,1,nhánh;hành lá,3,nhánh','Nấu gạo với 1,2 lít nước khoảng 25 phút cho nhừ.|Hấp cá với gừng 10 phút tới khi chín hẳn, gỡ xương.|Cho cà rốt bào vào cháo nấu 5 phút.|Thêm cá, nêm vừa ăn, rắc hành.','Dễ ăn khi mệt hoặc đầy bụng.'],
['s10','Bún thịt nạc nướng rau sống rửa kỹ','sang',35,'dam xo','hat','bún tươi,300,g;thịt nạc vai heo,140,g;xà lách,1,cây;dưa leo,1,quả;đậu phộng rang,20,g;sả,1,cây;nước mắm,2,muỗng canh','Ướp thịt với sả băm và nước mắm 15 phút.|Nướng hoặc áp chảo đến khi chín hết bên trong.|Rửa rau từng lá dưới vòi nước chảy.|Xếp bún, rau, thịt, rắc đậu phộng, chan nước mắm pha loãng.','Bụng yếu thì trụng rau qua nước sôi.'],
['s11','Cháo gạo lứt gà nấm','sang',45,'dam xo','','gạo lứt,80,g;ức gà,100,g;nấm rơm,100,g;cà rốt,1,củ;hành lá,2,nhánh','Ngâm gạo lứt từ tối hôm trước.|Nấu gạo với 1,2 lít nước khoảng 35 phút cho nhừ.|Luộc gà trong nồi cháo 15 phút tới khi chín hết hồng, vớt ra xé sợi.|Cho nấm và cà rốt vào nấu 6 phút, thêm gà, nêm nhạt, rắc hành.','Nấu sẵn buổi tối, sáng hâm sôi lại.'],
['s12','Khoai lang, trứng luộc và sữa ít béo','sang',25,'dam ca xo','trung sua','khoai lang,300,g;trứng gà,2,quả;sữa tươi ít béo tiệt trùng không đường,400,ml','Rửa sạch khoai, hấp 20 phút tới khi mềm.|Luộc trứng 10 phút cho lòng đỏ chín hẳn.|Ăn kèm mỗi người một ly sữa.',''],
['s13','Bún gạo lứt gà xé rau cải','sang',30,'dam xo ca','','bún gạo lứt khô,120,g;ức gà,120,g;cải xanh,200,g;gừng,1,nhánh;nước mắm,1,muỗng canh','Luộc gà với 1,2 lít nước và gừng 18 phút, tới khi chín hết hồng.|Vớt gà, xé sợi.|Luộc bún theo hướng dẫn trên gói.|Cho cải vào nước dùng nấu 3 phút, nêm nhạt, chan lên bún và gà.',''],

['m1','Cá hồi áp chảo sốt chanh','man',20,'dam o3','ca','phi lê cá hồi,220,g;chanh,1,quả;tỏi,2,tép;dầu ô liu,1,muỗng canh','Thấm khô cá, rắc chút muối tiêu.|Áp chảo mặt da 5 phút, lật thêm 4 phút.|Kiểm tra giữa miếng cá: thịt đục màu, tách lớp dễ là chín.|Phi tỏi, vắt chanh, rưới lên cá.','Cá béo: tối đa 2 phần mỗi tuần.'],
['m2','Thịt bò xào bông cải xanh','man',20,'dam sat fol','bo','thịt bò thăn,180,g;bông cải xanh,300,g;tỏi,3,tép;nước mắm,1,muỗng canh','Thái bò mỏng, ướp tỏi và nước mắm 10 phút.|Chần bông cải 1 phút.|Xào bò lửa lớn đến khi chín hết màu đỏ.|Cho bông cải vào đảo 2 phút.','Vitamin C trong bông cải giúp hấp thu sắt.'],
['m3','Đậu hũ nhồi thịt sốt cà','man',35,'dam ca','nanh','đậu hũ,250,g;thịt nạc heo xay,80,g;cà chua,3,quả;hành lá,3,nhánh;nước mắm,1,muỗng canh','Trộn thịt với hành và chút tiêu, nhồi vào đậu hũ đã khoét.|Áp chảo sơ các mặt.|Xào cà chua thành sốt, nêm nước mắm.|Cho đậu vào rim 15 phút, thịt bên trong phải chín hẳn.',''],
['m4','Ức gà rim gừng','man',30,'dam','','ức gà,200,g;gừng,1,nhánh;hành tím,2,củ;nước mắm,1,muỗng canh;mật ong,1,muỗng cà phê','Cắt gà miếng vừa, ướp nước mắm 10 phút.|Phi gừng và hành tím.|Cho gà vào đảo săn, thêm nửa chén nước và mật ong.|Rim 15 phút, gà chín hết hồng.','Dùng một nhánh gừng nhỏ như gia vị là đủ.'],
['m5','Tôm rim cà chua','man',20,'dam','tom','tôm tươi,220,g;cà chua,2,quả;tỏi,2,tép;hành lá,2,nhánh;nước mắm,1,muỗng canh','Lột vỏ, bỏ chỉ lưng tôm.|Phi tỏi, xào cà chua cho mềm.|Cho tôm vào rim 6 phút tới khi tôm đỏ và cong hẳn.|Nêm vừa, rắc hành.',''],
['m6','Trứng hấp thịt nấm','man',30,'dam','trung','trứng gà,3,quả;thịt nạc heo xay,80,g;nấm rơm,80,g;hành lá,2,nhánh;nước mắm,2,muỗng cà phê','Băm nấm, trộn với thịt, trứng, hành, nước mắm.|Đổ vào tô, đậy nắp.|Hấp lửa vừa 22 phút.|Chọc thử giữa tô thấy khô, không còn lỏng là được.',''],
['m7','Cá lóc kho tiêu nhạt','man',35,'dam','ca','cá lóc cắt khoanh,280,g;hành tím,3,củ;tiêu,1,muỗng cà phê;nước mắm,1,muỗng canh;đường,1,muỗng cà phê','Ướp cá với hành, tiêu, nước mắm 15 phút.|Thắng đường nhạt, cho cá vào.|Thêm nước xâm xấp, kho lửa nhỏ 20 phút.|Để nước kho còn hơi loãng cho đỡ mặn.',''],
['m8','Cá nục hấp cà chua','man',30,'dam o3 sat','ca','cá nục,300,g;cà chua,3,quả;hành tây,1,củ;thì là,1,nắm;nước mắm,1,muỗng canh','Làm sạch cá, khía nhẹ.|Lót cà chua và hành tây vào đĩa, đặt cá lên.|Rưới nước mắm, hấp 18 phút tới khi chín kỹ.|Rắc thì là, đậy nắp thêm 1 phút.','Cá béo: tối đa 2 phần mỗi tuần.'],
['m9','Thịt heo nạc luộc chấm mắm chanh','man',30,'dam','','thịt nạc vai heo,200,g;hành tím,2,củ;chanh,1,quả;nước mắm,1,muỗng canh','Đun sôi nước với hành tím, cho thịt vào.|Luộc lửa nhỏ 25 phút, chích thấy nước trong.|Để nguội bớt rồi thái mỏng.|Pha nước mắm chanh loãng để chấm.',''],
['m10','Bò kho cà rốt','man',75,'dam sat','bo','thịt bắp bò,220,g;cà rốt,3,củ;sả,2,cây;gừng,1,nhánh;cà chua,2,quả;nước mắm,1,muỗng canh','Ướp bò với sả, gừng, nước mắm 15 phút.|Xào săn, thêm cà chua đảo mềm.|Đổ ngập nước, hầm 50 phút.|Cho cà rốt vào hầm thêm 15 phút.','Nấu nồi lớn, chia hộp cấp đông ăn dần.'],
['m11','Gà nấu đậu lăng','man',40,'dam sat fol xo','','đùi gà bỏ da,200,g;đậu lăng,80,g;cà rốt,1,củ;hành tây,1,củ;tỏi,2,tép','Rửa đậu lăng, để ráo.|Xào hành, tỏi, cho gà vào áp vàng.|Thêm đậu, cà rốt và 600 ml nước.|Nấu lửa nhỏ 25 phút cho đậu mềm, gà chín kỹ.',''],
['m12','Đậu hũ sốt nấm','man',25,'dam ca','nanh','đậu hũ,300,g;nấm đùi gà,200,g;hành lá,3,nhánh;tỏi,2,tép;nước tương,1,muỗng canh','Áp chảo đậu hũ cho vàng nhẹ.|Xào nấm với tỏi tới khi chín mềm.|Thêm nước tương và nửa chén nước.|Cho đậu hũ vào rim 5 phút, rắc hành.','Nước tương thường có lúa mì, kiểm tra nhãn nếu bạn dị ứng.'],
['m13','Cá basa kho nghệ','man',30,'dam','ca','cá basa cắt khoanh,280,g;nghệ tươi,1,nhánh;hành tím,2,củ;nước mắm,1,muỗng canh','Giã nghệ với hành tím, ướp cá 15 phút.|Áp chảo cá sơ hai mặt.|Thêm nước xâm xấp, kho nhỏ lửa 15 phút.|Nêm lại cho nhạt vừa.','Dùng nghệ như gia vị nấu ăn, không uống tinh nghệ liều cao.'],
['m14','Thịt bằm xào đậu que','man',20,'dam fol xo','','thịt nạc heo xay,150,g;đậu que,300,g;tỏi,3,tép;nước mắm,1,muỗng canh','Cắt đậu que khúc ngắn, luộc 4 phút.|Phi tỏi, xào thịt tơi và chín hẳn.|Cho đậu que vào đảo 4 phút.|Nêm nước mắm.','Đậu que phải nấu chín kỹ.'],
['m15','Ức gà xào bông cải nấm','man',25,'dam fol xo','','ức gà,180,g;bông cải xanh,250,g;nấm đùi gà,100,g;tỏi,2,tép;nước mắm,2,muỗng cà phê','Thái gà mỏng, ướp tỏi và nước mắm 10 phút.|Chần bông cải 1 phút.|Xào gà 6 phút tới khi chín hết hồng.|Cho nấm và bông cải vào đảo 4 phút.',''],
['m16','Đậu trắng hầm cà chua thịt nạc','man',60,'dam fol xo','','đậu trắng khô,100,g;thịt nạc heo xay,80,g;cà chua,3,quả;hành tây,1,củ','Ngâm đậu qua đêm, đổ bỏ nước ngâm.|Luộc sôi mạnh 10 phút, hạ lửa nấu 35 phút tới khi mềm.|Xào hành tây, thịt chín hẳn, thêm cà chua đảo mềm.|Cho đậu vào hầm 10 phút, nêm nhạt.','Đậu phải nấu chín mềm.'],

['c1','Canh cải bó xôi thịt bằm','canh',15,'fol sat','','cải bó xôi,300,g;thịt nạc heo xay,50,g;hành tím,1,củ','Phi hành, xào thịt chín.|Thêm 800 ml nước, đun sôi, vớt bọt.|Cho rau vào nấu 2 phút rồi tắt bếp.','Nấu rau vừa chín để giữ folate.'],
['c2','Canh bí đỏ đậu phộng','canh',25,'xo','hat','bí đỏ,350,g;đậu phộng,40,g;hành lá,2,nhánh','Ngâm và giã sơ đậu phộng.|Nấu đậu với 900 ml nước 10 phút.|Cho bí vào nấu 10 phút cho mềm.|Nêm, rắc hành.',''],
['c3','Canh cua mồng tơi','canh',30,'ca fol','tom','cua đồng xay,150,g;mồng tơi,250,g;mướp,1,quả','Lọc cua với 1 lít nước, bỏ bã.|Đun nhỏ lửa, không khuấy khi gạch bắt đầu nổi.|Khi sôi, cho mướp và mồng tơi vào.|Nấu sôi kỹ thêm 5 phút.',''],
['c4','Canh cải xanh nấu gừng cá lóc','canh',25,'ca dam','ca','cải bẹ xanh,300,g;phi lê cá lóc,80,g;gừng,1,nhánh','Đun sôi 900 ml nước với gừng.|Thả cá vào nấu 6 phút cho chín.|Cho cải vào nấu 3 phút.|Nêm nhạt.',''],
['c5','Súp lơ và cà rốt luộc chấm mè','canh',15,'fol xo','hat','bông cải xanh,250,g;cà rốt,1,củ;mè rang,1,muỗng canh','Cắt rau miếng vừa ăn.|Luộc cà rốt 4 phút, thêm bông cải 2 phút.|Vớt ra, chấm mè rang với chút muối.',''],
['c6','Canh chua rau củ nấm','canh',25,'xo','','cà chua,2,quả;thơm,150,g;đậu bắp,100,g;nấm rơm,150,g;me chín,1,muỗng canh','Dầm me với nước ấm, lọc lấy nước.|Nấu cà chua, thơm với 900 ml nước 8 phút.|Thêm nấm và đậu bắp nấu 6 phút.|Nêm nước me cho vừa chua.','Thơm nấu chín, lượng món ăn bình thường.'],
['c7','Rau muống xào tỏi','canh',10,'sat xo','','rau muống,400,g;tỏi,4,tép;dầu hạt cải,1,muỗng canh','Nhặt rửa rau thật kỹ, chần nhanh nước sôi.|Phi tỏi thơm.|Xào lửa lớn 3 phút, nêm nhạt.',''],
['c8','Canh rong biển đậu hũ','canh',15,'ca sat','nanh','rong biển khô,8,g;đậu hũ,200,g;hành lá,2,nhánh','Ngâm rong biển 10 phút, rửa vài lần nước.|Đun sôi 800 ml nước, cho đậu hũ vào 3 phút.|Thêm rong biển nấu 3 phút, rắc hành.','Rong biển giàu i-ốt: ăn khoảng 1 lần mỗi tuần. Có bệnh tuyến giáp thì hỏi bác sĩ, có thể đổi món.'],
['c9','Canh khoai mỡ tôm bằm','canh',25,'xo','tom','khoai mỡ,300,g;tôm tươi,60,g;rau om,1,nắm','Nạo hoặc bào nhuyễn khoai, đeo găng tay cho khỏi ngứa.|Xào tôm bằm chín, thêm 900 ml nước, đun sôi.|Cho khoai vào khuấy, nấu 10 phút.|Rắc rau om rửa kỹ.',''],
['c10','Măng tây xào nấm','canh',15,'fol xo','','măng tây,250,g;nấm đùi gà,150,g;tỏi,2,tép;dầu ô liu,1,muỗng canh','Bỏ gốc già, cắt khúc măng tây.|Xào nấm với tỏi 4 phút.|Cho măng tây vào đảo 4 phút, nêm nhạt.',''],

['p1','Sữa chua trái cây','phu',5,'ca','sua','sữa chua không đường,2,hộp;chuối,1,quả;dâu tây,100,g','Rửa dâu thật kỹ.|Cắt trái cây, trộn với sữa chua tiệt trùng.',''],
['p2','Đậu nành lông luộc','phu',10,'fol','nanh','đậu nành lông,200,g','Luộc với chút muối 6 đến 8 phút cho chín.|Để ráo, bóc vỏ ăn.',''],
['p3','Cam và một nắm hạt','phu',3,'fol xo','hat','cam,2,quả;hạnh nhân,40,g','Bóc cam ăn cả múi để có chất xơ.|Ăn kèm một nắm nhỏ hạt không muối.',''],
['p4','Sinh tố bơ sữa','phu',6,'ca fol','sua','bơ sáp,1,quả;sữa tươi ít béo tiệt trùng không đường,350,ml','Lấy thịt bơ, xay với sữa cho mịn.|Uống ngay, hạn chế thêm đường.',''],
['p5','Khoai lang hấp','phu',25,'xo','','khoai lang,300,g','Rửa sạch, để nguyên vỏ.|Hấp 20 phút tới khi đâm đũa xuyên qua.',''],
['p6','Bắp luộc và sữa đậu nành','phu',25,'xo dam','nanh','bắp,2,trái;sữa đậu nành,400,ml','Luộc bắp 20 phút.|Dùng sữa đậu nành ít đường, loại có bổ sung canxi càng tốt.',''],
['p7','Chè đậu đỏ ít đường','phu',60,'fol sat xo','','đậu đỏ,100,g;đường,1,muỗng canh','Ngâm đậu qua đêm, đổ bỏ nước ngâm.|Nấu với 800 ml nước khoảng 50 phút cho mềm.|Thêm đường sau cùng, cho rất ít.',''],
['p8','Táo và phô mai cứng','phu',3,'ca xo','sua','táo,2,quả;phô mai cheddar tiệt trùng,50,g','Rửa táo, cắt miếng.|Ăn kèm phô mai cứng làm từ sữa tiệt trùng.','']
].map(r=>({id:r[0],name:r[1],kind:r[2],min:r[3],nut:r[4].split(' '),al:r[5]?r[5].split(' '):[],ing:r[6].split(';').map(x=>{const p=x.split(',');return{n:p[0],q:+p[1],u:p[2]}}),steps:r[7].split('|'),note:r[8]}));

// Dưỡng chất trong 100 g ăn được, lấy từ USDA SR28 (phạm vi công cộng); món không có trong bảng dùng loại gần nhất.
// tên: [[kcal, đạm g, bột đường g, béo g, xơ g, canxi mg, sắt mg, folate mcg, EPA+DHA mg], phần ăn được, {đơn vị: gram}]
const DC={
 "yến mạch":[[379,13.2,67.7,6.5,10.1,52,4.25,32,0],1,{}],
 "thịt nạc heo xay":[[134,21.2,0,4.9,0,13,0.82,2,0],1,{}],
 "bí đỏ":[[26,1,6.5,0.1,0.5,21,0.8,16,0],1,{}],
 "hành lá":[[32,1.8,7.3,0.2,2.6,72,1.48,64,0],1,{"nhánh":10}],
 "nước mắm":[[35,5.1,3.6,0,0,43,0.78,51,3],1,{"muỗng cà phê":6,"muỗng canh":18}],
 "bánh phở tươi":[[108,1.8,24,0.2,1,4,0.14,1,0],1,{}],
 "thịt bắp bò":[[128,21.8,0,3.9,0,20,2.32,8,0],1,{}],
 "hành tây":[[40,1.1,9.3,0.1,1.7,23,0.21,19,0],1,{"củ":110}],
 "gừng":[[80,1.8,17.8,0.8,2,16,0.6,11,0],1,{"nhánh":8}],
 "rau thơm":[[23,3.1,2.6,0.6,1.6,177,3.17,68,0],1,{"nắm":20}],
 "bánh mì nguyên cám":[[252,12.4,42.7,3.5,6,161,2.47,42,0],1,{"lát":32}],
 "trứng gà":[[143,12.6,0.7,9.5,0,56,1.75,47,58],1,{"quả":50}],
 "bơ sáp":[[160,2,8.5,14.7,6.7,12,0.55,81,0],1,{"quả":150}],
 "cà chua":[[18,0.9,3.9,0.2,1.2,10,0.27,15,0],1,{"quả":100}],
 "chanh":[[30,0.7,10.5,0.2,2.8,33,0.6,8,0],1,{"quả":30}],
 "bún tươi":[[108,1.8,24,0.2,1,4,0.14,1,0],1,{}],
 "phi lê cá lóc":[[96,20.1,0,1.7,0,10,0.56,24,91],1,{}],
 "thì là":[[43,3.5,7,1.1,2.1,208,6.59,150,0],1,{"nắm":20}],
 "gạo nếp":[[370,6.8,81.7,0.6,2.8,11,1.6,7,0],1,{}],
 "đậu xanh không vỏ":[[347,23.9,62.6,1.1,16.3,132,6.74,625,0],1,{}],
 "miến dong":[[351,0.2,86.1,0.1,0.5,25,2.17,2,0],1,{}],
 "đùi gà bỏ da":[[121,19.7,0,4.1,0,7,0.81,4,9],0.75,{}],
 "nấm hương khô":[[296,9.6,75.4,1,11.5,11,1.72,163,0],1,{"cái":3}],
 "cà rốt":[[41,0.9,9.6,0.2,2.8,33,0.3,19,0],1,{"củ":80}],
 "sữa tươi ít béo tiệt trùng không đường":[[42,3.4,5,1,0,125,0.03,5,0],1,{"ml":1.03}],
 "chuối":[[89,1.1,22.8,0.3,2.6,5,0.26,20,0],1,{"quả":100}],
 "hạt chia":[[486,16.5,42.1,30.7,34.4,631,7.72,49,0],1,{"muỗng cà phê":4}],
 "óc chó":[[654,15.2,13.7,65.2,6.7,98,2.91,98,0],1,{}],
 "bánh tráng mỏng":[[364,6,80.2,0.6,1.6,18,0.7,3,0],1,{"cái":8}],
 "mộc nhĩ":[[284,9.2,73,0.7,70.1,159,5.88,38,0],1,{}],
 "gạo":[[365,7.1,80,0.7,1.3,28,0.8,8,0],1,{}],
 "phi lê cá basa":[[95,16.4,0,2.8,0,14,0.3,10,364],1,{}],
 "thịt nạc vai heo":[[148,19.6,0,7.1,0,14,1.22,5,0],1,{}],
 "xà lách":[[15,1.4,2.9,0.1,1.3,36,0.86,38,0],1,{"cây":150}],
 "dưa leo":[[15,0.7,3.6,0.1,0.5,16,0.28,7,0],1,{"quả":150}],
 "đậu phộng rang":[[587,24.4,21.3,49.7,8.4,58,1.58,97,0],1,{}],
 "gạo lứt":[[367,7.5,76.2,3.2,3.6,9,1.29,23,0],1,{}],
 "ức gà":[[120,22.5,0,2.6,0,5,0.37,9,7],1,{}],
 "nấm rơm":[[32,3.8,4.6,0.7,2.5,10,1.43,38,0],1,{}],
 "khoai lang":[[86,1.6,20.1,0.1,3,30,0.61,11,0],1,{}],
 "bún gạo lứt khô":[[367,7.5,76.2,3.2,3.6,9,1.29,23,0],1,{}],
 "cải xanh":[[27,2.9,4.7,0.4,3.2,115,1.64,12,0],1,{}],
 "phi lê cá hồi":[[208,20.4,0,13.4,0,9,0.34,26,1966],1,{}],
 "tỏi":[[149,6.4,33.1,0.5,2.1,181,1.7,3,0],1,{"tép":3}],
 "dầu ô liu":[[884,0,0,100,0,1,0.56,0,0],1,{"muỗng canh":13.5}],
 "thịt bò thăn":[[131,22.1,0,4.1,0,25,1.61,13,3],1,{}],
 "bông cải xanh":[[34,2.8,6.6,0.4,2.6,47,0.73,63,0],1,{}],
 "đậu hũ":[[76,8.1,1.9,4.8,0.3,350,5.36,15,0],1,{}],
 "hành tím":[[72,2.5,16.8,0.1,3.2,37,1.2,34,0],1,{"củ":15}],
 "mật ong":[[304,0.3,82.4,0,0.2,6,0.42,2,0],1,{"muỗng cà phê":7}],
 "tôm tươi":[[71,13.6,0.9,1,0,54,0.21,19,138],0.7,{}],
 "cá lóc cắt khoanh":[[96,20.1,0,1.7,0,10,0.56,24,91],0.8,{}],
 "tiêu":[[251,10.4,64,3.3,25.3,443,9.71,17,0],1,{"muỗng cà phê":2}],
 "đường":[[387,0,100,0,0,1,0.05,0,0],1,{"muỗng cà phê":4,"muỗng canh":12}],
 "cá nục":[[158,20.1,0,7.9,0,23,1.16,2,1441],0.6,{}],
 "đậu lăng":[[352,24.6,63.4,1.1,10.7,35,6.51,479,0],1,{}],
 "nấm đùi gà":[[33,3.3,6.1,0.4,2.3,3,1.33,38,0],1,{}],
 "nước tương":[[53,8.1,4.9,0.6,0.8,33,1.45,14,0],1,{"muỗng canh":16}],
 "cá basa cắt khoanh":[[95,16.4,0,2.8,0,14,0.3,10,364],0.85,{}],
 "đậu que":[[31,1.8,7,0.2,2.7,37,1.03,33,0],1,{}],
 "đậu trắng khô":[[333,23.4,60.3,0.8,15.2,240,10.44,388,0],1,{}],
 "cải bó xôi":[[23,2.9,3.6,0.4,2.2,99,2.71,194,0],1,{}],
 "đậu phộng":[[567,25.8,16.1,49.2,8.5,92,4.58,240,0],1,{}],
 "cua đồng xay":[[87,18.1,0,1.1,0,89,0.74,44,320],0.5,{}],
 "mồng tơi":[[19,1.8,3.4,0.3,0,109,1.2,140,0],0.8,{}],
 "mướp":[[20,1.2,4.3,0.2,1.1,20,0.36,7,0],1,{"quả":200}],
 "cải bẹ xanh":[[27,2.9,4.7,0.4,3.2,115,1.64,12,0],1,{}],
 "mè rang":[[567,17,26,48,16.9,131,7.78,96,0],1,{"muỗng canh":9}],
 "thơm":[[50,0.5,13.1,0.1,1.4,13,0.29,18,0],1,{}],
 "đậu bắp":[[33,1.9,7.5,0.2,3.2,82,0.62,60,0],1,{}],
 "me chín":[[239,2.8,62.5,0.6,5.1,74,2.8,14,0],1,{"muỗng canh":15}],
 "rau muống":[[19,2.6,3.1,0.2,2.1,77,1.67,57,0],0.8,{}],
 "dầu hạt cải":[[884,0,0,100,0,0,0,0,0],1,{"muỗng canh":14}],
 "rong biển khô":[[45,3,9.1,0.6,0.5,150,2.18,196,186],8.75,{}],
 "khoai mỡ":[[118,1.5,27.9,0.2,4.1,17,0.54,23,0],1,{}],
 "rau om":[[23,3.1,2.6,0.6,1.6,177,3.17,68,0],1,{"nắm":15}],
 "măng tây":[[20,2.2,3.9,0.1,2.1,24,2.14,52,0],1,{}],
 "sữa chua không đường":[[61,3.5,4.7,3.2,0,121,0.05,7,0],1,{"hộp":100}],
 "dâu tây":[[32,0.7,7.7,0.3,2,16,0.41,24,0],1,{}],
 "đậu nành lông":[[109,11.2,7.6,4.7,4.8,60,2.11,303,0],0.5,{}],
 "cam":[[47,0.9,11.8,0.1,2.4,40,0.1,30,0],1,{"quả":130}],
 "hạnh nhân":[[579,21.1,21.6,49.9,12.5,269,3.71,44,0],1,{}],
 "bắp":[[86,3.3,18.7,1.4,2,2,0.52,42,0],1,{"trái":100}],
 "sữa đậu nành":[[54,3.3,6.3,1.8,0.6,25,0.64,18,0],1,{"ml":1.03}],
 "đậu đỏ":[[329,19.9,62.9,0.5,12.7,66,4.98,622,0],1,{}],
 "táo":[[52,0.3,13.8,0.2,2.4,6,0.12,3,0],1,{"quả":180}],
 "phô mai cheddar tiệt trùng":[[404,22.9,3.1,33.3,0,710,0.14,27,11],1,{}]
};
// Mức tham khảo mỗi ngày cho nữ 19 đến 50 tuổi: [vị trí trong DC, tên, đơn vị, mức]
const MUC=[[1,'Đạm','g',50],[4,'Chất xơ','g',25],[5,'Canxi','mg',1000],[6,'Sắt','mg',18],[7,'Folate','mcg',400]];

// Thực đơn xoay 14 ngày, xếp theo BANG: mỗi tuần 2 bữa cá (1 cá béo), rong biển 1 lần, đa số bữa sáng là tinh bột nguyên hạt
const PLAN={
sang:'s1 s3 s11 s2 s7 s12 s13 s1 s12 s3 s10 s7 s11 s6',
trua:'m1 m4 m2 m7 m11 m10 m15 m8 m4 m2 m13 m11 m10 m15',
toi:'m14 m12 m6 m3 m5 m9 m16 m14 m12 m6 m3 m5 m9 m16',
truac:'c1 c7 c6 c3 c1 c5 c10 c1 c7 c6 c3 c1 c5 c10',
toic:'c2 c5 c10 c7 c8 c2 c9 c2 c5 c10 c7 c8 c2 c9'
};
for(const k in PLAN)PLAN[k]=PLAN[k].split(' ');

// Đường dẫn đọc thêm
const SRC={
cdc:['CDC: Axit folic','https://www.cdc.gov/folic-acid/about/index.html'],
nhsavoid:['NHS: Thực phẩm cần tránh','https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/'],
nhsdiet:['NHS: Ăn uống khi mang thai','https://www.nhs.uk/pregnancy/keeping-well/have-a-healthy-diet/'],
med:['Nghiên cứu: ăn kiểu Địa Trung Hải và IVF','https://pubmed.ncbi.nlm.nih.gov/29390148/'],
tudu:['Từ Dũ: Quy trình IVF','https://www.tudu.com.vn/vn/huong-dan-dich-vu/kham-hiem-muon/qui-trinh-thu-tinh-ong-nghiem-va-cac-ky-thuat-lien-quan/'],
vinivf:['Vinmec: Một chu kỳ IVF','https://www.vinmec.com/vie/bai-viet/mot-chu-ky-thu-tinh-ong-nghiem-dien-ra-nhu-nao-vi'],
ta:['Tâm Anh: Chuẩn bị trước IVF','https://tamanhhospital.vn/chuan-bi-truoc-khi-lam-ivf/'],
ohss:['Cleveland Clinic: Quá kích buồng trứng','https://my.clevelandclinic.org/health/diseases/17972-ovarian-hyperstimulation-syndrome-ohss'],
mft:['Bệnh viện Manchester: OHSS (PDF)','https://mft.nhs.uk/app/uploads/sites/4/2024/01/SMPIL-23-041-OHSS-2026.pdf'],
asrm:['ASRM: Chuyển phôi','https://www.asrm.org/practice-guidance/practice-committee-documents/performing-the-embryo-transfer-a-guideline-2017/'],
nhsivf:['NHS: IVF','https://www.nhs.uk/tests-and-treatments/ivf'],
hfea:['HFEA: IVF','https://hfea.gov.uk/treatments/explore-all-treatments/in-vitro-fertilisation-ivf/'],
unsw:['UNSW: Bảng giai đoạn phôi','https://embryology.med.unsw.edu.au/embryology/index.php/Carnegie_stage_table'],
m1:['Mayo Clinic: Ba tháng đầu','https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/in-depth/prenatal-care/art-20045302'],
m2:['Mayo Clinic: Ba tháng giữa','https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/in-depth/fetal-development/art-20046151'],
m3:['Mayo Clinic: Ba tháng cuối','https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/in-depth/fetal-development/art-20045997'],
vin:['Vinmec: Thai nhi theo tuần','https://www.vinmec.com/vie/bai-viet/qua-trinh-thai-nhi-hinh-thanh-va-phat-trien-theo-tung-tuan-vi'],
acog:['ACOG: Cách tính ngày dự sinh','https://www.acog.org/-/media/project/acog/acogorg/clinical/files/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date.pdf']
};

// Bảng dinh dưỡng chuẩn bị mang thai: [nhóm, nên, hạn chế hoặc tránh]
const BANG=[
['Tinh bột','Gạo lứt, khoai lang, yến mạch, các loại đậu, bánh mì nguyên cám','Nhiều cơm trắng, bánh mì trắng, bánh ngọt, nước ngọt, trà sữa'],
['Chất đạm','Cá, ức gà bỏ da, thịt nạc, trứng chín, đậu phụ, đậu đỗ','Ba chỉ, da gà, xúc xích, thịt nguội'],
['Chất béo','Dầu ô liu, dầu hạt cải, óc chó, hạnh nhân, cá béo','Đồ chiên, mì gói, pizza, bơ thực vật, nhiều dầu dừa hoặc dầu cọ'],
['Cá, khoảng 2 bữa mỗi tuần','Cá hồi, cá trích, cá nục, nấu chín','Cá lớn nhiều thủy ngân: cá mập, cá kiếm, cá thu lớn, cá ngừ đại dương'],
['Rau, trái cây, chất xơ','Rau xanh, bông cải, chuối, táo, lê; ăn nguyên quả','Uống nước ép thay cho trái cây'],
['Canxi','Sữa ít béo, sữa chua, đậu phụ','Sữa chưa tiệt trùng'],
['Đồ uống','Nước lọc, sữa, sữa đậu nành ít đường','Rượu bia; caffeine quá 200 mg mỗi ngày'],
['An toàn','Ăn chín, uống sôi, rửa kỹ rau và trái cây','Nem chua, tré, thịt tái, gỏi cá, trứng sống, gan'],
['Thuốc bổ','Axit folic 400 mcg mỗi ngày là mức phổ biến; vitamin D, sắt, canxi, omega-3 thì hỏi bác sĩ','Vitamin A dạng retinol, dầu gan cá, tự uống liều cao']
];

// Mỗi giai đoạn: tên, dinh dưỡng, việc gợi ý, mẹo xoay vòng theo ngày
const PHASES={
prep:{name:'Chuẩn bị',eat:{h:'Xây nền khỏe trước chu kỳ',do:['Ăn kiểu Địa Trung Hải: nhiều rau, đậu, cá, ngũ cốc nguyên hạt, dầu ô liu','Axit folic 400 mcg mỗi ngày là mức phổ biến; hỏi bác sĩ liều của riêng bạn','Đạm ở mỗi bữa: cá, trứng chín, thịt nạc, đậu'],no:['Rượu bia và thuốc lá, cả hai vợ chồng','Caffeine: giữ dưới 200 mg mỗi ngày','Nước ngọt, đồ chiên, đồ ăn nhanh']},
 todo:['Uống axit folic theo đơn','Đi bộ 30 phút','Gom giấy tờ: đăng ký kết hôn, căn cước','Ghi câu hỏi cho bác sĩ','Khám răng trước chu kỳ','Hỏi bác sĩ về tiêm ngừa','Nhắc chồng làm tinh dịch đồ'],
 tips:[['Bắt đầu axit folic sớm','CDC khuyên bắt đầu ít nhất 1 tháng trước khi thụ thai, vì ống thần kinh của bé hình thành từ những tuần rất đầu.','cdc'],['Chồng cũng cần chuẩn bị','Tinh trùng mất khoảng 2 đến 3 tháng để tạo mới. Bỏ thuốc lá, bớt rượu và ngủ đủ từ bây giờ là kịp lúc.','ta'],['Ăn kiểu Địa Trung Hải','Một nghiên cứu ghi nhận kết quả IVF tốt hơn ở phụ nữ dưới 35 tuổi không béo phì ăn theo kiểu này. Đây là mối liên hệ, chưa phải bằng chứng chắc chắn.','med'],['Kể hết thuốc đang dùng','Gồm cả thuốc bắc, trà thảo dược và thực phẩm chức năng. Có loại nên ngưng trước khi kích trứng.','tudu'],['Mua gì cũng nên hỏi trước','Nhiều dịch vụ làm thêm trong IVF chưa đủ bằng chứng giúp tăng cơ hội có con. Hỏi bác sĩ: có lợi gì cho riêng mình?','hfea'],['Tập vừa sức','Đi bộ, bơi, yoga nhẹ đều tốt. Mục tiêu là đều đặn, không cần nặng.','ta'],['Cá béo hai lần mỗi tuần là đủ','Cá hồi, cá mòi, cá nục giàu omega-3. Không quá 2 phần mỗi tuần, tránh cá mập, cá kiếm và cá cờ.','nhsavoid'],['Hiểu lịch trình','Một chu kỳ thường gồm: kích trứng, theo dõi nang, chọc hút, tạo phôi, chuyển phôi, thử thai. Mỗi bệnh viện có phác đồ riêng.','vinivf'],['Tránh gan và pa tê gan','Gan chứa rất nhiều vitamin A, không tốt cho thai. Tập bỏ thói quen này từ bây giờ.','nhsavoid'],['Ngủ là một phần điều trị','Thử tắt màn hình trước giờ ngủ 30 phút tối nay.','nhsivf'],['Chọn người đồng hành','Nhờ một người bạn tin tưởng cùng đi khám, cùng ghi chép. Bạn không cần tự lo hết.','nhsivf'],['Sắt đi cùng vitamin C','Thịt bò với bông cải, đậu với cam. Uống trà, cà phê cách bữa ăn khoảng 1 giờ.','nhsdiet']]},
stim:{name:'Kích trứng',eat:{h:'Ăn nhẹ bụng, đủ đạm',do:['Chia nhỏ bữa khi đầy bụng','Đạm và rau ở mỗi bữa, thêm chất xơ để tránh táo bón','Uống nước đều theo cơn khát'],no:['Rượu bia, thuốc lá','Đồ sống, tái','Món quá mặn hoặc sinh hơi nếu bạn đang đầy bụng']},
 todo:['Tiêm thuốc đúng giờ','Kiểm tra số thuốc còn lại','Đi siêu âm theo dõi nang','Đi bộ nhẹ 15 phút','Bỏ kim vào hộp đựng vật nhọn'],
 tips:[['Tiêm cùng khung giờ','Giữ giờ tiêm ổn định như bác sĩ dặn. Lỡ giờ thì gọi bệnh viện, đừng tự tiêm bù.','vinivf'],['Đổi bên khi tiêm','Đổi vị trí mỗi lần giúp da đỡ đau và bầm. App nhớ bên lần trước giúp bạn.','nhsivf'],['Đi lại nhẹ nhàng','Buồng trứng đang to lên. Tránh chạy nhảy, vặn người mạnh và nâng nặng.','ohss'],['Theo dõi nang noãn','Siêu âm giúp bác sĩ chỉnh liều. Số nang khác nhau ở mỗi người, đừng so với ai.','vinivf'],['Mũi trưởng thành trứng rất quan trọng','Mũi này canh giờ chính xác, thường khoảng 34 đến 36 giờ trước khi chọc hút. Đặt hai báo thức.','vinivf'],['Biết dấu hiệu quá kích','Bụng căng nhanh, tăng cân nhanh, tiểu ít, khó thở: gọi bệnh viện ngay.','ohss'],['Cảm xúc lên xuống là bình thường','Nội tiết thay đổi, lịch khám dày. Hôm nay làm ít hơn một việc cũng được.','nhsivf'],['Bảo quản thuốc đúng','Có loại cần để tủ lạnh, có loại không. Đọc nhãn và hỏi khi nhận thuốc.','tudu']]},
heal:{name:'Hồi phục sau chọc hút',eat:{h:'Dễ tiêu, uống theo cơn khát',do:['Cháo, súp, cơm mềm với đạm nạc','Uống đều theo cơn khát, không cần ép uống thật nhiều','Rau và trái cây để đỡ táo bón do thuốc'],no:['Rượu bia','Đồ sống, tái','Tự uống thuốc giảm đau chưa hỏi bác sĩ']},
 todo:['Nghỉ ngơi, có người ở cùng','Ghi cân nặng buổi sáng','Để ý lượng nước tiểu','Uống thuốc theo đơn','Hỏi kết quả phôi'],
 tips:[['Hôm nay chỉ cần nghỉ','Đau râm ran và ra chút máu là thường gặp. Đau tăng dần, sốt hoặc chảy máu nhiều thì gọi bệnh viện.','nhsivf'],['Cân mỗi sáng','Tăng cân nhanh kèm bụng căng có thể là dấu hiệu quá kích buồng trứng.','ohss'],['Uống bao nhiêu nước?','Hướng dẫn của bệnh viện Manchester: uống theo cơn khát, không cần quá nhiều. Bác sĩ dặn khác thì theo bác sĩ.','mft'],['Phôi đang ở phòng nuôi','Phôi thường được nuôi tới ngày 3 hoặc ngày 5. Số phôi giảm dần qua từng ngày là chuyện thường gặp.','vinivf'],['Để ý bắp chân','Một chân sưng đau, đau ngực hoặc khó thở cần đi cấp cứu ngay.','mft'],['Đi lại nhẹ trong nhà','Đi vài vòng ngắn giúp máu lưu thông. Chưa vội tập thể dục lại.','ohss']]},
lining:{name:'Chuẩn bị chuyển phôi',eat:{h:'Giữ đều, không cần món thần kỳ',do:['Tiếp tục đĩa ăn cân bằng và axit folic','Cá chín, đậu, rau xanh đậm','Bữa phụ nhỏ để đủ năng lượng'],no:['Rượu bia, thuốc lá','Thảo dược hay tía tô liều nhiều khi chưa hỏi bác sĩ','Đồ sống, tái']},
 todo:['Dùng thuốc nội tiết đúng giờ','Siêu âm niêm mạc','Hỏi cách chuẩn bị ngày chuyển phôi','Chuẩn bị đồ mặc thoải mái','Xin nghỉ làm ngày chuyển phôi'],
 tips:[['Không có món làm dày niêm mạc chắc chắn','Dinh dưỡng chỉ hỗ trợ. Thuốc nội tiết và siêu âm mới quyết định ngày chuyển phôi.','ta'],['Hỏi trước về bàng quang','Nhiều nơi dặn uống nước để bàng quang hơi đầy khi chuyển phôi. Hỏi bệnh viện của bạn.','nhsivf'],['Chuyển phôi thường khá nhanh','Thủ thuật làm dưới hướng dẫn siêu âm, thường không cần gây mê.','vinivf'],['Chuẩn bị một ngày êm','Chọn sẵn phim nhẹ, món dễ ăn và người chở về.','nhsivf'],['Sau chuyển phôi không cần nằm yên','Hướng dẫn của ASRM không khuyên nằm bất động sau chuyển phôi. Bạn đứng dậy đi lại, phôi không rơi ra.','asrm']]},
wait:{name:'Chờ thử thai',eat:{h:'Ăn như đang có bầu',do:['Ăn chín, uống sôi, đủ bữa','Tiếp tục axit folic và thuốc nội tiết theo đơn','Rau, trái cây và nước để đỡ táo bón'],no:['Rượu bia, thuốc lá','Caffeine trên 200 mg mỗi ngày','Gan, cá sống, trứng lòng đào, sữa chưa tiệt trùng']},
 todo:['Dùng thuốc nội tiết đúng giờ','Đi bộ nhẹ','Làm một việc mình thích','Chuẩn bị lịch xét nghiệm máu','Không tự ngưng thuốc'],
 tips:[['Không cần nằm một chỗ','ASRM có bằng chứng tốt để không khuyên nằm nghỉ tuyệt đối. Sinh hoạt nhẹ bình thường là được.','asrm'],['Đừng đoán theo triệu chứng','Căng ngực, đau lâm râm có thể do thuốc nội tiết. Có hay không có đều chưa nói lên điều gì.','nhsivf'],['Ra chút máu chưa phải là kết quả','Cứ tiếp tục thuốc và gọi bệnh viện hỏi. Đừng tự ngưng.','nhsivf'],['Thử máu đúng ngày','Que thử quá sớm dễ sai. Theo ngày hẹn xét nghiệm của bệnh viện.','tudu'],['Một giờ không nghĩ tới IVF','Chọn một việc bận tay: nướng bánh, xếp hình, tưới cây.','nhsivf']]},
preg:{name:'Mang thai',eat:{h:'Đủ chất cho hai mẹ con',do:['Đạm, rau xanh đậm và tinh bột nguyên hạt mỗi ngày','Sắt, canxi, i-ốt và DHA: hỏi bác sĩ liều phù hợp','2 phần cá mỗi tuần, trong đó 1 phần cá béo'],no:['Gan và pa tê; cá mập, cá kiếm, cá cờ','Thịt, cá, trứng còn sống hoặc lòng đào; sữa chưa tiệt trùng','Rượu bia; caffeine trên 200 mg mỗi ngày']},
 todo:['Uống vitamin theo đơn','Đi bộ 20 phút','Ăn đủ bữa phụ','Ghi câu hỏi cho lần khám tới','Trò chuyện với bé'],
 tips:[['Ăn cho hai người, không phải gấp đôi','Chất lượng quan trọng hơn số lượng. Ăn đều và đa dạng nhóm chất.','nhsdiet'],['Rửa rau dưới vòi nước chảy','Đất cát trên rau có thể mang ký sinh trùng. Rửa kỹ cả loại đóng gói.','nhsavoid'],['Caffeine cộng dồn','Trà, cà phê, nước ngọt có ga, sô-cô-la đều tính. Giữ dưới 200 mg mỗi ngày.','nhsavoid'],['Thịt nguội cần làm nóng','Xúc xích, thịt xông khói nên nấu bốc khói rồi mới ăn.','nhsavoid'],['Đỡ ợ nóng','Ăn bữa nhỏ, không nằm ngay sau khi ăn.','nhsdiet'],['Đỡ táo bón','Thêm đậu, khoai lang, trái cây cả múi và nước.','nhsdiet'],['Phô mai nào ăn được?','Phô mai cứng thì ổn. Tránh loại mềm mốc trắng, mốc xanh chưa nấu chín.','nhsavoid'],['Trà thảo mộc có giới hạn','Không quá 4 ly mỗi ngày và tránh cam thảo. Hỏi bác sĩ trước khi dùng thảo dược.','nhsavoid'],['Sắt và canxi nên tách giờ','Canxi có thể cản hấp thu sắt. Hỏi bác sĩ cách chia giờ uống.','nhsdiet'],['Nghiêng người khi ngủ','Từ khoảng tuần 28, nằm nghiêng khi đi ngủ an toàn hơn nằm ngửa.','m3']]},
rest:{name:'Tạm nghỉ',eat:{h:'Ăn để thấy ấm bụng',do:['Món nóng, dễ nấu, món bạn thích','Uống đủ nước, ăn đủ bữa'],no:['Bỏ bữa','Ép mình ăn kiêng']},
 todo:['Gọi cho một người thân','Đi dạo ngắn','Ngủ sớm','Hẹn bác sĩ khi sẵn sàng'],
 tips:[['Bạn không làm gì sai','Phần lớn kết quả phụ thuộc vào chất lượng phôi và những điều không ai điều khiển được.','nhsivf'],['Buồn bao lâu cũng được','Không có lịch cho cảm xúc. Nói ra với người bạn tin, hoặc một chuyên viên tâm lý.','nhsivf'],['Khi sẵn sàng, hỏi bác sĩ','Điều gì đã học được từ chu kỳ này? Có cần nghỉ hay đổi phác đồ?','hfea'],['Chăm một việc nhỏ','Tắm nước ấm, thay ga giường, nấu một nồi canh.','nhsivf']]}
};

// Phôi theo ngày tuổi (tính từ thụ tinh): [từ, đến, chuyện của bé]
const EMBRYO=[[3,3,'Phôi khoảng 8 tế bào, nhỏ hơn một hạt cát.'],[4,4,'Các tế bào ép sát nhau, trông như trái dâu tằm. Người ta gọi là phôi dâu.'],[5,5,'Phôi nang: một nhóm tế bào sẽ thành em bé, lớp ngoài sẽ thành nhau thai.'],[6,6,'Phôi nang thường bắt đầu thoát khỏi lớp vỏ trong suốt.'],[7,7,'Phôi thường bắt đầu bám vào niêm mạc tử cung.'],[8,8,'Phôi bám chắc hơn, lớp ngoài bắt đầu ăn sâu vào niêm mạc.'],[9,9,'Phôi lún dần vào niêm mạc. Quá trình làm tổ kéo dài vài ngày.'],[10,10,'Lớp nhau thai sơ khai lớn lên và bắt đầu tiết hCG.'],[11,12,'Phôi thường đã nằm gọn trong niêm mạc. Lượng hCG tăng dần.'],[13,14,'Những nhánh đầu tiên của nhau thai hình thành, chuẩn bị trao đổi chất với mẹ.'],[15,16,'Phôi bắt đầu chia thành ba lớp. Mọi cơ quan sẽ mọc ra từ đây.'],[17,18,'Trục sống lưng sơ khai xuất hiện, phân biệt đầu và đuôi.'],[19,21,'Rãnh thần kinh gấp lại, khởi đầu của não và tủy sống.'],[22,23,'Ống tim bắt đầu co bóp. Ống thần kinh bắt đầu khép lại.'],[24,25,'Phần ống thần kinh phía đầu khép lại. Mắt và tai có dấu vết đầu tiên.'],[26,27,'Chồi tay nhú ra như hai nụ nhỏ.'],[28,28,'Ống thần kinh thường đã khép xong. Chồi chân bắt đầu xuất hiện.'],[29,31,'Tim chia ngăn dần. Mầm phổi và thủy tinh thể đang hình thành.'],[32,34,'Bàn tay có dạng mái chèo nhỏ. Não lớn nhanh.'],[35,37,'Bàn chân thành hình. Mắt bắt đầu có sắc tố.'],[38,40,'Những tia ngón tay hiện ra. Vành tai đang nắn hình.'],[41,43,'Khuỷu tay bắt đầu gập được. Thân người thẳng dần.'],[44,46,'Xương bắt đầu cứng lại. Mí mắt hình thành.'],[47,49,'Các ngón tay tách rời dần.'],[50,52,'Ngón chân tách rời. Đầu tròn hơn.'],[53,55,'Tay chân dài ra, bàn tay chạm được vào nhau.'],[56,62,'Khép lại giai đoạn phôi. Các cơ quan chính đã có nền móng, từ đây bé được gọi là thai nhi.']];
// Tuần thai (tính từ kỳ kinh cuối): [bé, mẹ, dài đầu mông mm, nặng g]
const WEEKS={3:['Phôi đang tìm chỗ làm tổ.','Cơ thể chưa có dấu hiệu gì rõ.'],4:['Phôi làm tổ và nhau thai sơ khai bắt đầu lớn.','Có thể mệt hoặc căng ngực, phần nhiều do nội tiết.'],5:['Não, tủy sống và tim bắt đầu hình thành.','Có thể bắt đầu buồn nôn, sợ mùi.'],6:['Ống thần kinh khép lại, chồi tay chân nhú ra.','Đi tiểu nhiều hơn. Bác sĩ có thể hẹn siêu âm quanh tuần 6 đến 7.'],7:['Não và khuôn mặt lớn nhanh, lỗ mũi hiện dần.','Ăn ít một, giữ bánh lạt cạnh giường nếu buồn nôn buổi sáng.'],8:['Ngón tay bắt đầu thành hình, môi trên và mũi rõ hơn.','Nôn không giữ được nước thì cần đi khám.'],9:['Khuỷu tay xuất hiện, ngón chân thấy được.','Quần có thể hơi chật vì đầy hơi.'],10:['Ngón tay chân hết màng, dài ra.','Hỏi bác sĩ về xét nghiệm sàng lọc.'],11:['Bé chính thức là thai nhi. Mầm răng xuất hiện.','Siêu âm đo độ mờ da gáy thường làm từ tuần 11 đến gần hết tuần 13.'],12:['Móng tay bắt đầu mọc, gương mặt có nét người.','Cơn buồn nôn có thể bắt đầu dịu.',61,14],13:['Bé bắt đầu tạo nước tiểu, thải vào nước ối.','Nhiều mẹ thấy khỏe hơn từ khoảng này.'],14:['Cổ rõ hơn, tay chân cân đối dần.','Bước vào ba tháng giữa. Thèm ăn trở lại.',87,45],15:['Da đầu bắt đầu tạo kiểu tóc.','Có thể nghẹt mũi, chảy máu chân răng nhẹ.'],16:['Mắt cử động chậm rãi, đầu thẳng hơn.','Bụng bắt đầu nhú.',120,110],17:['Bé lăn lộn trong nước ối.','Chọn áo ngực nâng đỡ thoải mái.'],18:['Bé có thể bắt đầu nghe được âm thanh.','Một số mẹ thấy máy nhẹ. Con đầu thường muộn hơn.',140,200],19:['Lớp sáp bảo vệ da bé hình thành.','Căng dây chằng gây nhói hai bên bụng dưới.'],20:['Nửa chặng đường. Bé ngủ và thức có nhịp.','Siêu âm hình thái thường làm khoảng tuần 18 đến 22.',160,320],21:['Bé tập mút ngón tay.','Chuột rút về đêm: duỗi chân trước khi ngủ.'],22:['Lông mày và tóc đã thấy được.','Đi giày thấp, đứng dậy từ từ.',190,460],23:['Vân tay bắt đầu hình thành.','Mắt cá chân có thể hơi sưng cuối ngày.'],24:['Da nhăn, hồng và trong mờ.','Xét nghiệm tiểu đường thai kỳ thường làm tuần 24 đến 28.',210,630],25:['Bé có thể phản ứng với giọng quen.','Nói chuyện, hát cho bé nghe.'],26:['Phổi bắt đầu tạo chất giúp phế nang mở ra.','Đau lưng: kê gối khi ngồi.',230,820],27:['Hệ thần kinh tiếp tục hoàn thiện.','Hỏi bác sĩ về các mũi tiêm khi mang thai.'],28:['Mắt mở hé, đã có lông mi.','Ba tháng cuối bắt đầu. Để ý kiểu đạp quen thuộc của bé.',250,1000],29:['Bé đạp, duỗi người, nắm tay.','Bé máy ít hơn bình thường: đi khám ngay, đừng chờ.'],30:['Tóc có thể đã dày. Tủy xương tạo hồng cầu.','Khó thở nhẹ khi leo cầu thang là hay gặp.',270,1300],31:['Bé bắt đầu tăng cân nhanh.','Bữa nhỏ giúp đỡ ợ nóng.'],32:['Móng chân thấy được. Lông tơ rụng dần.','Cơn gò sinh lý có thể đến rồi đi.',280,1700],33:['Đồng tử phản ứng với ánh sáng.','Đau đầu dữ, mờ mắt, phù nhanh: đi khám ngay.'],34:['Móng tay dài tới đầu ngón.','Soạn giỏ đồ đi sinh.',300,2100],35:['Da mịn, tay chân bụ bẫm hơn.','Chọn đường tới viện và người đưa đi.'],36:['Bé chiếm gần hết chỗ trong tử cung.','Lịch khám dày hơn.'],37:['Bé có thể xoay đầu xuống.','Ra nước hoặc ra máu: vào viện ngay.'],38:['Vòng đầu và vòng bụng gần bằng nhau.','Nghỉ bất cứ lúc nào có thể.',340,2900],39:['Ngực bé nhô rõ, sẵn sàng gặp mẹ.','Tập thở chậm.'],40:['Tuần dự sinh. Mỗi bé một cỡ, một ngày riêng.','Ít bé ra đời đúng ngày dự sinh. Theo lịch hẹn của bác sĩ.',360,3400]};
