document.addEventListener('DOMContentLoaded', function () {
  const STORAGE_KEY = 'dai_doi_so_k02_v1';
  const TRAINING_STORAGE_KEY = 'dai_doi_so_k02_training_v1';

  /* =========================================================================
     PHẦN 1: DỮ LIỆU KHÓA HỌC CÔNG TÁC HUẤN LUYỆN (6 HỌC PHẦN - 19 BÀI GIẢNG)
     ========================================================================= */
  const TRAINING_CURRICULUM = [
    {
      id: 'vo-thuat',
      title: '1. Võ thuật CAND',
      shortTitle: 'Võ thuật',
      icon: 'swords',
      lessons: [
        {
          id: 'vt-dam',
          code: 'Bài 1.1',
          title: 'Kỹ thuật Đấm cơ bản (Đấm thẳng, đấm móc, đấm thấp)',
          duration: '15 phút',
          level: 'Cơ bản',
          simType: 'martial-punch',
          command: 'Khẩu lệnh: "Tư thế thủ thế – Đấm thẳng trái/phải – Bắt đầu!". Nhằm tấn công trực diện mục tiêu vùng mặt, ức và hạ sườn đối tượng.',
          phases: [
            { name: 'Pha 1: Tư thế thủ thế', caption: 'Hai chân đứng rộng bằng vai, chân trái trước, nắm đấm che kín cằm và sườn.' },
            { name: 'Pha 2: Phát lực đấm thẳng', caption: 'Xoay hông, đẩy vai tống nắm đấm thẳng trục về mục tiêu, tay còn lại thu sát cằm.' },
            { name: 'Pha 3: Thu tay về vị trí thủ', caption: 'Rút nhanh nắm đấm theo đường cũ về giữ thế phòng thủ liên hoàn.' }
          ],
          steps: [
            { title: 'Bước 1: Chuẩn bị tư thế thủ thế', desc: 'Chân trái bước lên trước một bước tự nhiên, trọng tâm dồn đều 50/50 hai chân, hai tay nắm chặt đặt ngang cằm và xương gò má.' },
            { title: 'Bước 2: Phát lực từ chân – hông – vai', desc: 'Đạp mạnh mũi chân sau, xoay hông và vai theo hướng đấm; cổ tay giữ thẳng trục với cẳng tay, úp mu bàn tay khi chạm mục tiêu.' },
            { title: 'Bước 3: Đấm móc ngang & đấm thấp', desc: 'Đấm móc giữ khuỷu tay góc 90 độ đánh vòng ngang cằm đối phương; đấm thấp hạ nhẹ trọng tâm tấn công vùng chấn thủy.' }
          ],
          notes: 'Không rụt vai hoặc vung tay lấy đà trước khi đấm (lộ ý đồ). Tay không đấm luôn giữ chặt bảo vệ thái dương và cằm.'
        },
        {
          id: 'vt-da',
          code: 'Bài 1.2',
          title: 'Kỹ thuật Đá cơ bản (Đá thẳng trước, đá tạt ngang, đá hậu)',
          duration: '20 phút',
          level: 'Cơ bản',
          simType: 'martial-kick',
          command: 'Khẩu lệnh: "Đá thẳng trước – Đá tạt ngang – Bắt đầu!". Tạo uy lực tầm trung và xa, khống chế đối tượng giữ khoảng cách.',
          phases: [
            { name: 'Pha 1: Nâng gối trụ vững', caption: 'Dồn trọng tâm sang chân trụ, co cao gối chân đá sát ngực.' },
            { name: 'Pha 2: Bật ống chân phát lực', caption: 'Duỗi thẳng khớp gối, tống mũi bàn chân hoặc mu bàn chân vào mục tiêu.' },
            { name: 'Pha 3: Thu chân hạ tấn', caption: 'Gập gối thu chân về nhanh để tránh bị đối phương bắt chân phản đòn.' }
          ],
          steps: [
            { title: 'Bước 1: Đá thẳng trước (Tống trước)', desc: 'Nâng cao đùi chân sau, bẻ ngược cổ chân dùng ức bàn chân hoặc gót chân đạp thẳng vào bụng dưới đối phương.' },
            { title: 'Bước 2: Đá tạt ngang (Vòng cầu)', desc: 'Xoay mũi chân trụ 90 độ, lật hông quét ngang ống đồng/mu bàn chân vào sườn hoặc đùi ngoài đối tượng.' },
            { title: 'Bước 3: Thu chân giữ thăng bằng', desc: 'Sau khi chạm mục tiêu phải lập tức co gối rút chân về vị trí thủ ban đầu, không để rơi tự do mất thăng bằng.' }
          ],
          notes: 'Chân trụ hơi chùng gối để giữ thăng bằng; hai tay luôn giữ cao che vùng đầu mặt trong suốt quá trình ra đòn.'
        },
        {
          id: 'vt-do',
          code: 'Bài 1.3',
          title: 'Kỹ thuật Đỡ gạt & Phòng thủ (Đỡ thượng, đỡ hạ, gạt ngang)',
          duration: '15 phút',
          level: 'Cơ bản',
          simType: 'martial-block',
          command: 'Khẩu lệnh: "Đỡ thượng – Đỡ hạ – Gạt ngang trong/ngoài!". Hóa giải đòn đánh, hung khí của đối tượng trước khi phản công.',
          phases: [
            { name: 'Pha 1: Quan sát hướng tấn công', caption: 'Mắt quan sát vai và hông đối phương để phán đoán đường đòn.' },
            { name: 'Pha 2: Đưa cẳng tay gạt chuyển hướng', caption: 'Dùng cạnh ngoài cẳng tay gạt lệch lực tấn công ra khỏi trục cơ thể.' },
            { name: 'Pha 3: Giữ thế sẵn sàng phản công', caption: 'Tay kia giữ sát cằm, sẵn sàng tung đòn đấm hoặc khóa tay đối tượng.' }
          ],
          steps: [
            { title: 'Bước 1: Đỡ thượng (Chống đòn bổ từ trên xuống)', desc: 'Đưa cẳng tay chếch lên trước trán khoảng 1 nắm tay, góc nghiêng 45 độ để làm trượt lực đánh xuống hai bên.' },
            { title: 'Bước 2: Đỡ hạ (Chống đòn đá thấp)', desc: 'Vung chéo cẳng tay từ vai đối diện xuống dưới đầu gối, dùng cạnh ngoài xương trụ gạt bật chân đá.' },
            { title: 'Bước 3: Gạt ngang từ trong ra ngoài', desc: 'Xoay nhẹ thân người tránh trục thẳng, dùng cẳng tay gạt ngang cổ tay đối phương sang bên để mở khoảng trống phản đòn.' }
          ],
          notes: 'Không dùng tay đỡ trực diện vuông góc với lực đánh mạnh dễ gây chấn thương; phải kết hợp xoay hông lách người.'
        }
      ]
    },
    {
      id: 'giai-tan-dam-dong',
      title: '2. Giải tán đám đông',
      shortTitle: 'Giải tán đám đông',
      icon: 'shield',
      lessons: [
        {
          id: 'gt-chu-a',
          code: 'Bài 2.1',
          title: 'Đội hình Chữ A (Mũi nhọn chia cắt đám đông)',
          duration: '25 phút',
          level: 'Chiến thuật',
          simType: 'formation-a',
          command: 'Khẩu lệnh: "Tiểu đội (Trung đội) – Đội hình chữ A – Tiến!". Dùng để xẻ dọc, chia cắt đám đông quá khích thành các nhóm nhỏ.',
          phases: [
            { name: 'Pha 1: Lập đỉnh mũi nhọn chữ A', caption: 'Chiến sĩ số 1 và số 2 ghép khít lá chắn tạo góc nhọn 60° ở đỉnh.' },
            { name: 'Pha 2: Triển khai hai cánh sườn', caption: 'Các chiến sĩ tiếp theo xếp bậc thang lùi đều về hai cánh trái – phải.' },
            { name: 'Pha 3: Đội hình tiến bước nhịp đều', caption: 'Dùi cui gõ nhịp lá chắn, tiến đều đẩy dạt và tách đôi đám đông.' }
          ],
          steps: [
            { title: 'Bước 1: Bố trí đỉnh mũi nhọn', desc: 'Hai chiến sĩ khỏe, bản lĩnh nhất đứng đầu tạo góc nhọn 60 độ, mép lá chắn chồng khít không để hở khe.' },
            { title: 'Bước 2: Xếp bậc thang hai cánh', desc: 'Các chiến sĩ số lẻ đứng cánh trái, số chẵn đứng cánh phải; mỗi người lùi sau và chếch ngang 0,6m so với người trước.' },
            { title: 'Bước 3: Chỉ huy và hỏa lực hỗ trợ bên trong', desc: 'Tổ chỉ huy, loa tuyên truyền và tổ bắn đạn hơi cay/khói bố trí nằm gọn trong lòng chữ A được bảo vệ an toàn.' }
          ],
          notes: 'Tuyệt đối không để đứt quãng cự ly giữa các lá chắn khiến đối tượng lọt vào bên trong lòng đội hình.'
        },
        {
          id: 'gt-nga-ba-tu',
          code: 'Bài 2.2',
          title: 'Đội hình Chốt chặn Ngã 3, Ngã 4',
          duration: '25 phút',
          level: 'Chiến thuật',
          simType: 'formation-cross',
          command: 'Khẩu lệnh: "Trung đội – Chốt chặn hướng Bắc/Nam – Khóa chặt các ngả đường!". Ngăn chặn đám đông tràn vào mục tiêu trọng yếu.',
          phases: [
            { name: 'Pha 1: Khóa trục đường chính', caption: 'Hàng lá chắn 2 lớp dàn ngang kín mặt đường, tì chắc chân sau.' },
            { name: 'Pha 2: Bọc lót các nhánh rẽ ngã 3, ngã 4', caption: 'Các tổ cơ động xoay góc 45° bịt kín hai bên hông ngã giao nhau.' },
            { name: 'Pha 3: Chốt giữ & Cửa mở chiến thuật', caption: 'Duy trì tường lá chắn vững chắc, sẵn sàng mở cửa bắt giữ đối tượng cầm đầu.' }
          ],
          steps: [
            { title: 'Bước 1: Triển khai tuyến chắn chính diện', desc: 'Dàn hàng ngang 2 tuyến lá chắn sát mép vỉa hè hai bên đường, tuyến sau khóa khe hở của tuyến trước.' },
            { title: 'Bước 2: Bịt kín các nhánh giao cắt ngã 3, ngã 4', desc: 'Bố trí hai cánh quân khóa chặt hai nhánh rẽ ngang tại nút giao để ngăn đối tượng đánh vòng sau lưng đội hình chính.' },
            { title: 'Bước 3: Dự bị cơ động trung tâm nút giao', desc: 'Đặt tổ dự bị và xe chuyên dụng ở tâm ngã tư, sẵn sàng chi viện cho hướng chịu áp lực lớn nhất.' }
          ],
          notes: 'Chú ý kiểm soát các tòa nhà cao tầng và góc khuất quanh ngã tư để đề phòng gạch đá ném từ trên cao xuống.'
        },
        {
          id: 'gt-hang-ngang',
          code: 'Bài 2.3',
          title: 'Đội hình Hàng ngang Lá chắn tiến công & Bắt giữ',
          duration: '20 phút',
          level: 'Chiến thuật',
          simType: 'formation-line',
          command: 'Khẩu lệnh: "Toàn đội – Hàng ngang lá chắn – Tiến bước! Mở cửa bắt giữ!". Đẩy lùi đám đông và tách bắt đối tượng quá khích.',
          phases: [
            { name: 'Pha 1: Khóa tường lá chắn', caption: 'Cạnh lá chắn đặt sát nhau, tay trái giữ quai, tay phải cầm dùi cui sẵn sàng.' },
            { name: 'Pha 2: Tiến bước đồng bộ', caption: 'Bước chân trái trước, chân phải lướt theo, giữ thẳng hàng ngang.' },
            { name: 'Pha 3: Mở cửa & Khóa bắt mục tiêu', caption: 'Hai lá chắn tách ngang 1,2m cho tổ bắt giữ lao lên khống chế rồi khép lại ngay.' }
          ],
          steps: [
            { title: 'Bước 1: Liên kết tường lá chắn', desc: 'Đứng chân trước chân sau vững chắc, lá chắn che từ cằm tới đầu gối, mép lá chắn chồng lên nhau 5cm.' },
            { title: 'Bước 2: Kỹ thuật mở cửa bắt giữ', desc: 'Khi có lệnh chỉ huy, 2 chiến sĩ tại vị trí chỉ định lùi 1 bước mở khe hở 1,2m; tổ bắt giữ nhanh chóng lao ra áp giải đối tượng vào trong.' },
            { title: 'Bước 3: Khép kín đội hình', desc: 'Ngay khi tổ bắt giữ rút qua tuyến, hai lá chắn lập tức khép chặt lại vị trí ban đầu.' }
          ],
          notes: 'Không tự ý tách hàng đuổi theo đối tượng ra xa đội hình lá chắn.'
        }
      ]
    },
    {
      id: 'quan-su',
      title: '3. Quân sự chung',
      shortTitle: 'Quân sự',
      icon: 'compass',
      lessons: [
        {
          id: 'qs-nguy-trang',
          code: 'Bài 3.1',
          title: 'Lợi dụng địa hình, địa vật & Ngụy trang chiến đấu',
          duration: '20 phút',
          level: 'Cơ bản',
          simType: 'military-cover',
          command: 'Khẩu lệnh: "Lợi dụng gò đống/bờ ruộng phía trước – Ẩn nấp!". Che giấu hành động, bảo toàn lực lượng trước hỏa lực địch.',
          phases: [
            { name: 'Pha 1: Quan sát chọn vật che khuất', caption: 'Xác định vật che đỡ vững chắc, có tầm quan sát rộng về phía địch.' },
            { name: 'Pha 2: Tiếp cận bên phải/thấp vật che', caption: 'Cơ động thấp người áp sát phía sau vật che đỡ, không nhô đầu lên đỉnh.' },
            { name: 'Pha 3: Ngụy trang hòa lẫn địa hình', caption: 'Dùng lá cây, lưới ngụy trang phá vỡ đường nét mũ, vai và nòng súng.' }
          ],
          steps: [
            { title: 'Bước 1: Phân biệt vật che khuất và vật che đỡ', desc: 'Vật che khuất (bụi cây, rèm) chỉ che mắt nhìn; vật che đỡ (tường gạch, mô đất dày) chống được cả đạn bắn thẳng.' },
            { title: 'Bước 2: Nguyên tắc lợi dụng địa vật', desc: 'Luôn quan sát và bắn từ bên phải hoặc khe hở chân vật che đỡ; tránh nhô người lên đỉnh mô đất in bóng lên nền trời.' },
            { title: 'Bước 3: Ngụy trang cá nhân', desc: 'Cắm lá cây theo chiều mọc tự nhiên, thay lá mới khi héo; bôi giảm độ bóng của mặt và kim loại súng.' }
          ],
          notes: 'Tránh lợi dụng các địa vật độc lập, nổi bật giữa bãi trống vì dễ trở thành điểm chuẩn ngắm bắn của đối phương.'
        },
        {
          id: 'qs-luu-dan',
          code: 'Bài 3.2',
          title: 'Động tác ném lựu đạn xa trúng đích (Tư thế đứng/quỳ)',
          duration: '25 phút',
          level: 'Thực hành',
          simType: 'military-grenade',
          command: 'Khẩu lệnh: "Chuẩn bị lựu đạn – Ném!". Tiêu diệt sinh lực địch trong công sự, hỏa điểm tầm gần.',
          phases: [
            { name: 'Pha 1: Rút chốt an toàn', caption: 'Tay phải ôm chặt mỏ vịt, tay trái bẻ thẳng và rút dứt khoát chốt an toàn.' },
            { name: 'Pha 2: Vung tay lấy đà góc 45°', caption: 'Ngả người ra sau, chân trước thẳng, chân sau chùng gối vung lựu đạn.' },
            { name: 'Pha 3: Ném qua vật cản & Ẩn nấp', caption: 'Quất mạnh cổ tay thả lựu đạn ở góc 45°, lập tức hạ thấp người ẩn nấp.' }
          ],
          steps: [
            { title: 'Bước 1: Cầm lựu đạn và rút chốt', desc: 'Tay thuận nắm thân lựu đạn, ngón tay đè chặt cần bẩy (mỏ vịt); tay kia móc vòng chốt rút thẳng theo trục.' },
            { title: 'Bước 2: Tư thế lấy đà', desc: 'Đưa tay cầm lựu đạn vòng xuống dưới ra sau, thân trên ngả sau, mắt nhìn hướng mục tiêu.' },
            { title: 'Bước 3: Phát lực ném và ẩn nấp', desc: 'Dùng sức bật của chân sau, hông, vai và cổ tay ném lựu đạn bay theo đường cầu vồng góc 45°; ném xong cúi thấp ẩn nấp ngay.' }
          ],
          notes: 'Khi đã rút chốt an toàn tuyệt đối không buông lỏng cần bẩy trước khi ném; lựu đạn rơi xuống đất gần phải hô to và nằm sấp quay chân về hướng nổ.'
        }
      ]
    },
    {
      id: 'dieu-lenh',
      title: '4. Điều lệnh đội ngũ',
      shortTitle: 'Điều lệnh',
      icon: 'users-round',
      lessons: [
        {
          id: 'dl-doi-hinh-doi-ngu',
          code: 'Bài 4.1',
          title: 'Đội hình đội ngũ từng người (Nghiêm, nghỉ, quay tại chỗ, đi đều)',
          duration: '20 phút',
          level: 'Cơ bản',
          simType: 'drill-individual',
          command: 'Khẩu lệnh: "Nghiêm! – Nghỉ! – Bên phải (trái, đằng sau) quay! – Đi đều, bước!". Rèn luyện tác phong chính quy, thống nhất.',
          phases: [
            { name: 'Pha 1: Tư thế Nghiêm – Nghỉ', caption: 'Hai gót chân đặt sát nhau, mũi chân mở góc 45°, mắt nhìn thẳng, ngực nở.' },
            { name: 'Pha 2: Động tác Quay tại chỗ', caption: 'Lấy gót chân hướng quay và mũi chân kia làm trụ, xoay dứt khoát 90° hoặc 180°.' },
            { name: 'Pha 3: Động tác Đi đều', caption: 'Bước chân trái dài 75cm, tay đánh trước khủy gập, bàn tay cao ngang cúc áo ngực.' }
          ],
          steps: [
            { title: 'Bước 1: Tư thế Nghiêm & Nghỉ', desc: 'Khi nghe "Nghiêm!": người đứng thẳng, hai tay duỗi thẳng áp sát đường chỉ quần. Khi nghe "Nghỉ!": đầu gối trái hơi chùng, trọng tâm dồn vào chân phải.' },
            { title: 'Bước 2: Động tác quay tại chỗ (2 cử động)', desc: 'Cử động 1: Dùng gót chân phía quay và mũi chân kia làm trụ xoay người đúng hướng. Cử động 2: Đưa chân sau lên đặt sát gót chân trụ thành tư thế Nghiêm.' },
            { title: 'Bước 3: Động tác Đi đều (116 bước/phút)', desc: 'Nghe dứt động lệnh "Bước!", chân trái bước lên trước 75cm đặt cả bàn chân xuống đất; tay phải đánh ra trước, tay trái đánh thẳng ra sau.' }
          ],
          notes: 'Giữ thân trên thẳng đứng, không gật đầu hoặc lắc vai khi bước đi đều.'
        },
        {
          id: 'dl-tieu-doi-trung-doi',
          code: 'Bài 4.2',
          title: 'Đội hình đội ngũ Tiểu đội, Trung đội (Hàng ngang, hàng dọc)',
          duration: '25 phút',
          level: 'Tập thể',
          simType: 'drill-squad',
          command: 'Khẩu lệnh: "Tiểu đội (Trung đội) thành 1 (2, 3) hàng ngang/hàng dọc – Tập hợp!". Tổ chức đội hình nhanh chóng, cự ly chuẩn xác.',
          phases: [
            { name: 'Pha 1: Phát khẩu lệnh & Chọn vị trí chuẩn', caption: 'Người chỉ huy đứng nghiêm xác định hướng và điểm chuẩn tập hợp.' },
            { name: 'Pha 2: Các chiến sĩ chạy vào vị trí', caption: 'Chiến sĩ số 1 đứng cách chỉ huy 3 bước, các số tiếp theo xếp hàng ngang/dọc.' },
            { name: 'Pha 3: Gióng hàng & Điểm số báo cáo', caption: 'Nghe "Nhìn bên phải – Thẳng!", đánh mặt 45° gióng thẳng hàng vai và ngực.' }
          ],
          steps: [
            { title: 'Bước 1: Tập hợp đội hình hàng ngang', desc: 'Khoảng cách giữa hai chiến sĩ đứng cạnh nhau là 20cm (tính từ hai cánh tay). Các hàng sau cách hàng trước 1m.' },
            { title: 'Bước 2: Tập hợp đội hình hàng dọc', desc: 'Cự ly giữa người trước và người sau là 1m (tính từ gót chân người trước đến mũi chân người sau).' },
            { title: 'Bước 3: Chỉnh đốn hàng ngũ', desc: 'Nghe khẩu lệnh "Nhìn bên phải – Thẳng!", toàn đội đánh mặt sang phải 45 độ gióng hàng thẳng tắp; nghe "Thôi!" quay mặt về chính diện.' }
          ],
          notes: 'Khi chạy vào đội hình phải đi vòng phía sau lưng đội hình, không cắt ngang trước mặt người chỉ huy.'
        }
      ]
    },
    {
      id: 'ban-sung',
      title: '5. Bắn súng tiểu liên AK',
      shortTitle: 'Bắn súng',
      icon: 'crosshair',
      lessons: [
        {
          id: 'bs-ngam-ban',
          code: 'Bài 5.1',
          title: 'Yếu lĩnh Ngắm bắn & Lấy đường ngắm cơ bản',
          duration: '25 phút',
          level: 'Cơ bản',
          simType: 'shooting-aim',
          command: 'Khẩu lệnh: "Nằm chuẩn bị bắn! – Lấy đường ngắm đúng vào mục tiêu!". Đảm bảo độ chụm và chính xác cao.',
          phases: [
            { name: 'Pha 1: Đường ngắm cơ bản', caption: 'Đỉnh đầu ngắm nằm chính giữa và ngang bằng mép trên khe ngắm.' },
            { name: 'Pha 2: Đường ngắm đúng', caption: 'Đưa đường ngắm cơ bản vào điểm định ngắm (chính giữa mép dưới vòng đen bia số 4).' },
            { name: 'Pha 3: Nín thở & Bóp cò êm đều', caption: 'Thở ra một nửa, nín thở, dùng đốt đầu ngón trỏ bóp cò thẳng trục về sau.' }
          ],
          steps: [
            { title: 'Bước 1: Lấy đường ngắm cơ bản', desc: 'Nhắm mắt trái, dùng mắt phải nhìn qua chính giữa khe ngắm sao cho đỉnh đầu ngắm nằm đúng giữa và ngang bằng hai mép trên khe ngắm.' },
            { title: 'Bước 2: Xác định điểm ngắm đúng', desc: 'Giữ nguyên đường ngắm cơ bản, di chuyển cả khẩu súng đưa đỉnh đầu ngắm chạm chính giữa mép dưới mục tiêu (bia số 4 cự ly 100m).' },
            { title: 'Bước 3: Kỹ thuật giữ súng và bóp cò', desc: 'Báng súng tì chắc vào hõm vai; nín thở nhẹ và bóp cò êm, đều, thẳng trục nòng súng cho đến khi đạn nổ (không giật cò đột ngột).' }
          ],
          notes: 'Lỗi phổ biến nhất là "đón đạn" (nhắm mắt hoặc giật vai trước khi đạn nổ) làm đường đạn lệch thấp.'
        },
        {
          id: 'bs-tu-the-ban',
          code: 'Bài 5.2',
          title: 'Tư thế Nằm bắn, Quỳ bắn và Đứng bắn cơ bản',
          duration: '20 phút',
          level: 'Thực hành',
          simType: 'shooting-stance',
          command: 'Khẩu lệnh: "Nằm (Quỳ, Đứng) chuẩn bị bắn!". Tạo bệ tỳ cơ thể vững chắc giúp súng ổn định khi điểm xạ.',
          phases: [
            { name: 'Pha 1: Nằm bắn tạo góc 30°', caption: 'Thân người nằm chếch hướng bắn khoảng 30°, hai chân mở rộng bằng vai.' },
            { name: 'Pha 2: Quỳ bắn ba điểm tựa', caption: 'Gối phải quỳ xuống đất, mông ngồi trên gót chân phải, khuỷu trái tì gối trái.' },
            { name: 'Pha 3: Đứng bắn giữ trọng tâm', caption: 'Thân người nghiêng 45° so với hướng bắn, hai chân vững chắc giữ cân bằng.' }
          ],
          steps: [
            { title: 'Bước 1: Tư thế Nằm bắn (Ổn định nhất)', desc: 'Hai khuỷu tay chống rộng bằng vai tạo thành tam giác đều đỡ súng; hai mũi bàn chân hướng ra hai bên, gót chân áp sát đất.' },
            { title: 'Bước 2: Tư thế Quỳ bắn', desc: 'Chân trái bước lên trước, đầu gối phải hạ xuống đất; khuỷu tay trái đặt trên đầu gối trái tạo giá đỡ chắc chắn cho ốp lót tay.' },
            { title: 'Bước 3: Tư thế Đứng bắn', desc: 'Chân trái bước lên nửa bước, khuỷu tay trái khép sát sườn đỡ dưới hộp tiếp đạn/ốp lót tay, má áp nhẹ vào báng súng.' }
          ],
          notes: 'Luôn kiểm tra khóa an toàn và hướng nòng súng về phía mục tiêu an toàn trong mọi thao tác chuyển tư thế.'
        }
      ]
    },
    {
      id: 'van-dong-co-ban',
      title: '6. Vận động cơ bản',
      shortTitle: 'Vận động cơ bản',
      icon: 'footprints',
      lessons: [
        {
          id: 'vd-bo',
          code: 'Bài 6.1',
          title: 'Kỹ thuật Bò (Bò cao 2 chân 1 tay và Bò thấp sát đất)',
          duration: '20 phút',
          level: 'Cơ bản',
          simType: 'move-crawl',
          command: 'Khẩu lệnh: "Bò cao (Bò thấp) tiến về vật che đỡ phía trước!". Cơ động bí mật qua địa hình trống trải, vật che thấp.',
          phases: [
            { name: 'Pha 1: Tư thế bò cao (2 chân 1 tay)', caption: 'Tay trái chống đất, đầu gối co lên; tay phải cầm ốp lót tay súng hướng trước.' },
            { name: 'Pha 2: Phối hợp nhịp tay chân bò cao', caption: 'Chân phải tiến kết hợp tay trái chống tiến, nâng thấp mông không nhô cao.' },
            { name: 'Pha 3: Chuyển sang bò thấp sát đất', caption: 'Áp sát bụng xuống đất, dùng lực khuỷu tay và mũi chân kéo người trườn tiến.' }
          ],
          steps: [
            { title: 'Bước 1: Kỹ thuật Bò cao (2 chân 1 tay)', desc: 'Dùng khi vật che đỡ cao 0,6m–0,8m. Tay phải cầm ốp lót tay súng (nòng hướng chếch lên trên), tay trái chống đất phối hợp nhịp nhàng với hai đầu gối tiến về trước.' },
            { title: 'Bước 2: Kỹ thuật Bò thấp (Sát mặt đất)', desc: 'Dùng khi vật che đỡ thấp dưới 0,4m. Hai khuỷu tay chống đất (súng đặt trên hai cánh tay), co lần lượt từng chân dùng mũi bàn chân đạp đẩy người tiến sát mặt đất.' },
            { title: 'Bước 3: Chuyển đổi tư thế linh hoạt', desc: 'Khi địa hình thay đổi độ cao, chuyển đổi mượt giữa bò cao và bò thấp mà không đứng thẳng người lên.' }
          ],
          notes: 'Không để mông nhô cao quá vai khi bò; giữ nòng súng không cắm xuống bùn đất làm tắc nòng.'
        },
        {
          id: 'vd-truon',
          code: 'Bài 6.2',
          title: 'Kỹ thuật Trườn (Trườn bên sườn và Trườn sấp vượt vật cản thấp)',
          duration: '20 phút',
          level: 'Cơ bản',
          simType: 'move-slither',
          command: 'Khẩu lệnh: "Trườn qua bãi trống phía trước – Tiến!". Vận động cực thấp dưới hàng rào kẽm gai hoặc hỏa lực bắn thẳng.',
          phases: [
            { name: 'Pha 1: Áp sát thân người xuống đất', caption: 'Nằm sấp hoặc nghiêng sườn trái sát mặt đất, tay phải giữ quai/ốp súng.' },
            { name: 'Pha 2: Co chân & Đạp lực tiến', caption: 'Co chân phải lên phía hông, dùng cạnh trong bàn chân đạp mạnh đẩy thân tiến.' },
            { name: 'Pha 3: Kéo tay & Đổi nhịp liên tục', caption: 'Tay trái bám đất kéo hỗ trợ đồng thời đưa súng tiến dọc theo thân người.' }
          ],
          steps: [
            { title: 'Bước 1: Kỹ thuật Trườn bên sườn (Sườn trái)', desc: 'Nằm nghiêng bên sườn trái, súng đặt dọc trên đùi và sườn phải; chân phải co lên trước, dùng cạnh bàn chân đạp mạnh đẩy toàn thân trượt tiến về phía trước.' },
            { title: 'Bước 2: Kỹ thuật Trườn sấp', desc: 'Bụng, ngực áp sát mặt đất; dùng hai cẳng tay bám đất kéo người đồng thời hai chân thay nhau co đạp tiến từng nhịp.' },
            { title: 'Bước 3: Giữ độ cao cực thấp', desc: 'Đầu cúi thấp mắt liếc quan sát hướng tiến, không ngóc đầu cao quá 20cm so với mặt đất.' }
          ],
          notes: 'Trườn bên sườn giúp giữ súng sạch sẽ và dễ dàng chuyển sang tư thế nằm bắn ngay khi phát hiện mục tiêu.'
        },
        {
          id: 'vd-le',
          code: 'Bài 6.3',
          title: 'Kỹ thuật Lê (Lê cao, lê thấp vận chuyển vũ khí/thương binh)',
          duration: '20 phút',
          level: 'Thực hành',
          simType: 'move-drag',
          command: 'Khẩu lệnh: "Lê cao (Lê thấp) cơ động sang vị trí bên trái!". Vận động bí mật trong điều kiện bị thương hoặc mang vác nặng.',
          phases: [
            { name: 'Pha 1: Tư thế ngồi nghiêng chống tay', caption: 'Ngồi nghiêng bên mông trái, tay trái chống thẳng xuống đất làm trụ.' },
            { name: 'Pha 2: Co chân phải làm điểm đẩy', caption: 'Chân trái duỗi thẳng, chân phải co gối đặt bàn chân vững xuống đất.' },
            { name: 'Pha 3: Nhấc hông lướt tiến', caption: 'Phối hợp lực chống tay trái và đạp chân phải nhấc nhẹ hông trượt tiến.' }
          ],
          steps: [
            { title: 'Bước 1: Kỹ thuật Lê cao', desc: 'Ngồi nghiêng mông trái trên đất, tay trái chống thẳng xuống đất, chân trái duỗi thẳng, chân phải co lại đạp đất kết hợp tay trái nâng nhẹ hông lướt tiến về trước.' },
            { title: 'Bước 2: Kỹ thuật Lê thấp', desc: 'Hạ thấp thân người tì bằng khuỷu tay trái xuống đất (thay vì chống thẳng bàn tay) để giảm chiều cao bóng người khi vật che thấp.' },
            { title: 'Bước 3: Quản lý vũ khí khi lê', desc: 'Tay phải đặt súng dọc trên đùi phải, nòng súng luôn hướng về phía trước hoặc chếch lên trên an toàn.' }
          ],
          notes: 'Động tác lê rất hữu ích khi vượt địa hình mấp mô hoặc kéo thương binh/hòm đạn sát mặt đất.'
        },
        {
          id: 'vd-khom',
          code: 'Bài 6.4',
          title: 'Kỹ thuật Đi khom thấp và Khom cao',
          duration: '15 phút',
          level: 'Cơ bản',
          simType: 'move-crouch',
          command: 'Khẩu lệnh: "Khom cao (Khom thấp) – Tiến!". Cơ động nhanh tiếp cận mục tiêu sau các vật che đỡ cao ngang ngực hoặc thắt lưng.',
          phases: [
            { name: 'Pha 1: Đi khom cao (Vật che ~1,2m)', caption: 'Hai đầu gối hơi chùng, thân trên cúi nghiêng 30°–45°, bước chân êm nhanh.' },
            { name: 'Pha 2: Hạ trọng tâm đi khom thấp (Vật che ~0,8m)', caption: 'Gập sâu khớp gối và hông, thân người hạ thấp ngang vật che đỡ.' },
            { name: 'Pha 3: Sẵn sàng nổ súng khi dừng', caption: 'Hai tay giữ súng ở tư thế sẵn sàng chiến đấu, mắt quan sát liên tục.' }
          ],
          steps: [
            { title: 'Bước 1: Kỹ thuật Đi khom cao', desc: 'Áp dụng khi vận động sau bờ tường, rãnh hào cao 1,1m–1,4m. Chân hơi chùng gối, lưng hơi khom về trước, bước chân dài và êm, súng cầm tư thế sẵn sàng bắn.' },
            { title: 'Bước 2: Kỹ thuật Đi khom thấp', desc: 'Áp dụng khi vật che cao khoảng 0,7m–0,9m. Khuỵu sâu hai đầu gối, gập thân trên thấp sao cho đầu không nhô cao hơn mép vật che đỡ.' },
            { title: 'Bước 3: Chuyển từ đi khom sang nằm bắn', desc: 'Khi dừng lại hoặc gặp hỏa lực bất ngờ, lập tức lao người hạ thấp chuyển sang tư thế nằm bắn ẩn nấp.' }
          ],
          notes: 'Bước chân đặt từ gót đến mũi êm nhẹ, không dậm mạnh gây tiếng động khi tiếp cận mục tiêu ban đêm.'
        }
      ]
    }
  ];

  /* =========================================================================
     PHẦN 2: QUẢN LÝ TRẠNG THÁI KHÓA HỌC & CANVAS MÔ PHỎNG ĐỘNG TÁC
     ========================================================================= */
  function loadTrainingState() {
    try {
      const raw = localStorage.getItem(TRAINING_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.completedIds)) {
          return {
            completedIds: parsed.completedIds,
            notes: parsed.notes || {},
            customVideos: parsed.customVideos || {},
            activeLessonId: parsed.activeLessonId || 'vt-dam'
          };
        }
      }
    } catch (e) {}
    return {
      completedIds: ['vt-dam'],
      notes: {},
      customVideos: {},
      activeLessonId: 'vt-dam'
    };
  }

  function saveTrainingState() {
    try {
      localStorage.setItem(TRAINING_STORAGE_KEY, JSON.stringify(trainingState));
    } catch (e) {}
  }

  let trainingState = loadTrainingState();
  let selectedModuleFilter = 'ALL';
  let openModules = new Set(TRAINING_CURRICULUM.map(m => m.id));

  // Trình điều khiển mô phỏng động tác Canvas
  let simPlaying = true;
  let simProgress = 0; // 0 -> 100
  let simSpeed = 1.0;
  let simLastTimestamp = 0;
  let currentSimType = 'martial-punch';

  function getAllLessonsFlat() {
    const list = [];
    TRAINING_CURRICULUM.forEach(mod => {
      mod.lessons.forEach(lesson => {
        list.push({ ...lesson, moduleId: mod.id, moduleTitle: mod.title });
      });
    });
    return list;
  }

  function findLessonById(lessonId) {
    const flat = getAllLessonsFlat();
    return flat.find(l => l.id === lessonId) || flat[0];
  }

  function updateTrainingProgressUI() {
    const flat = getAllLessonsFlat();
    const total = flat.length;
    const completed = trainingState.completedIds.filter(id => flat.some(l => l.id === id)).length;
    const pct = total ? Math.round((completed / total) * 100) : 0;

    const pctEl = document.getElementById('training-progress-pct');
    const barEl = document.getElementById('training-progress-bar');
    const countEl = document.getElementById('training-progress-count');

    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (countEl) countEl.textContent = `Đã hoàn thành ${completed}/${total} bài`;
  }

  function renderModuleFilterPills() {
    const container = document.getElementById('module-filter-pills');
    if (!container) return;

    const pills = [
      { id: 'ALL', label: 'Tất cả (6 học phần)' },
      ...TRAINING_CURRICULUM.map(m => ({ id: m.id, label: m.shortTitle }))
    ];

    container.innerHTML = pills.map(p => {
      const isActive = selectedModuleFilter === p.id;
      const cls = isActive
        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';
      return `
        <button type="button" data-mod-filter="${p.id}"
          class="btn-mod-filter shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${cls}">
          ${p.label}
        </button>
      `;
    }).join('');
  }

  function renderTrainingSidebar() {
    const container = document.getElementById('training-modules-list');
    if (!container) return;

    const query = (document.getElementById('training-search')?.value || '').trim().toLowerCase();

    const filteredModules = TRAINING_CURRICULUM
      .filter(mod => selectedModuleFilter === 'ALL' || mod.id === selectedModuleFilter)
      .map(mod => {
        const matchedLessons = mod.lessons.filter(l =>
          !query ||
          l.title.toLowerCase().includes(query) ||
          l.command.toLowerCase().includes(query) ||
          mod.title.toLowerCase().includes(query)
        );
        return { ...mod, lessons: matchedLessons };
      })
      .filter(mod => mod.lessons.length > 0);

    if (!filteredModules.length) {
      container.innerHTML = `<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy bài học phù hợp từ khóa.</div>`;
      return;
    }

    container.innerHTML = filteredModules.map(mod => {
      const isOpen = openModules.has(mod.id) || query.length > 0;
      const doneCount = mod.lessons.filter(l => trainingState.completedIds.includes(l.id)).length;

      return `
        <div class="bg-white">
          <button type="button" data-toggle-module="${mod.id}"
            class="btn-toggle-module w-full px-4 py-3 text-left flex items-center justify-between gap-2 hover:bg-slate-50 transition cursor-pointer">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-7 h-7 rounded-lg bg-green-50 text-green-700 border border-green-200 flex items-center justify-center shrink-0">
                <i data-lucide="${mod.icon}" class="w-4 h-4"></i>
              </div>
              <div class="min-w-0">
                <p class="text-xs sm:text-sm font-bold text-slate-900 truncate">${mod.title}</p>
                <p class="text-[11px] text-slate-500">Hoàn thành ${doneCount}/${mod.lessons.length} bài</p>
              </div>
            </div>
            <i data-lucide="chevron-down" class="module-chevron w-4 h-4 text-slate-400 shrink-0 ${isOpen ? 'rotated' : ''}"></i>
          </button>

          <div class="module-accordion-body ${isOpen ? 'open' : ''}">
            <div class="module-accordion-inner bg-slate-50/60 border-t border-slate-100">
              <ul class="py-1">
                ${mod.lessons.map(lesson => {
                  const isCurrent = lesson.id === trainingState.activeLessonId;
                  const isDone = trainingState.completedIds.includes(lesson.id);
                  const rowBg = isCurrent
                    ? 'bg-green-50 border-l-4 border-green-700 text-green-950'
                    : 'hover:bg-slate-100/80 border-l-4 border-transparent text-slate-700';

                  return `
                    <li>
                      <button type="button" data-select-lesson="${lesson.id}"
                        class="btn-select-lesson w-full px-4 py-2.5 text-left flex items-start gap-2.5 transition cursor-pointer ${rowBg}">
                        <span class="mt-0.5 shrink-0 ${isDone ? 'text-green-600' : isCurrent ? 'text-amber-600' : 'text-slate-400'}">
                          <i data-lucide="${isDone ? 'check-circle-2' : isCurrent ? 'play-circle' : 'circle'}" class="w-4 h-4"></i>
                        </span>
                        <div class="min-w-0 flex-1">
                          <p class="text-xs font-semibold leading-snug ${isCurrent ? 'text-green-900 font-bold' : 'text-slate-800'}">
                            ${lesson.code}: ${lesson.title}
                          </p>
                          <p class="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
                            <span>${lesson.duration}</span>
                            <span>•</span>
                            <span>${lesson.level}</span>
                          </p>
                        </div>
                      </button>
                    </li>
                  `;
                }).join('')}
              </ul>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function convertToEmbedUrl(url) {
    if (!url) return null;
    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) {
      return { type: 'iframe', src: `[https://www.youtube.com/embed/$](https://www.youtube.com/embed/$){ytMatch[1]}?rel=0` };
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
      return { type: 'video', src: url };
    }
    return { type: 'iframe', src: url };
  }

  function renderActiveLesson(animate = true) {
    const flat = getAllLessonsFlat();
    const currentIndex = Math.max(0, flat.findIndex(l => l.id === trainingState.activeLessonId));
    const lesson = flat[currentIndex];
    trainingState.activeLessonId = lesson.id;
    currentSimType = lesson.simType;

    // Trigger smooth animation on lesson body
    const bodyAnim = document.getElementById('lesson-body-anim');
    if (animate && bodyAnim) {
      bodyAnim.classList.remove('lesson-switch-anim');
      void bodyAnim.offsetWidth; // reflow
      bodyAnim.classList.add('lesson-switch-anim');
    }

    // Header info
    document.getElementById('lesson-breadcrumb').innerHTML = `
      <span>${lesson.moduleTitle}</span>
      <span>•</span>
      <span>${lesson.code}</span>
    `;
    document.getElementById('lesson-title').textContent = lesson.title;
    document.getElementById('lesson-meta').innerHTML = `
      <span class="inline-flex items-center gap-1"><i data-lucide="clock" class="w-3.5 h-3.5 text-slate-400"></i> ${lesson.duration}</span>
      <span class="inline-flex items-center gap-1"><i data-lucide="layers" class="w-3.5 h-3.5 text-slate-400"></i> Cấp độ: ${lesson.level}</span>
      <span class="inline-flex items-center gap-1"><i data-lucide="video" class="w-3.5 h-3.5 text-green-700"></i> Video minh họa + Thuyết minh</span>
    `;

    // Complete button state
    const isDone = trainingState.completedIds.includes(lesson.id);
    const btnComplete = document.getElementById('btn-toggle-complete');
    if (isDone) {
      btnComplete.className = 'shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300 text-xs sm:text-sm font-bold transition cursor-pointer';
      btnComplete.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-green-700"></i><span>Đã hoàn thành ✓</span>`;
    } else {
      btnComplete.className = 'shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-green-700 hover:bg-green-800 text-white text-xs sm:text-sm font-semibold transition cursor-pointer shadow-xs';
      btnComplete.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4"></i><span>Đánh dấu Hoàn thành</span>`;
    }

    // Video vs Tactical Canvas Simulation
    const customUrl = trainingState.customVideos[lesson.id];
    const realWrapper = document.getElementById('real-video-wrapper');
    const canvasEl = document.getElementById('tactical-canvas');
    const simControls = document.getElementById('sim-controls-bar');
    const badgeMode = document.getElementById('video-badge-mode');
    const inputUrl = document.getElementById('input-custom-video-url');
    if (inputUrl) inputUrl.value = customUrl || '';

    if (customUrl) {
      const embed = convertToEmbedUrl(customUrl);
      canvasEl.classList.add('hidden');
      simControls.classList.add('hidden');
      realWrapper.classList.remove('hidden');
      badgeMode.textContent = 'VIDEO THỰC TẾ';
      if (embed.type === 'video') {
        realWrapper.innerHTML = `<video src="${embed.src}" controls class="w-full h-full object-contain bg-black"></video>`;
      } else {
        realWrapper.innerHTML = `<iframe src="${embed.src}" class="w-full h-full border-0" allowfullscreen></iframe>`;
      }
    } else {
      realWrapper.innerHTML = '';
      realWrapper.classList.add('hidden');
      canvasEl.classList.remove('hidden');
      simControls.classList.remove('hidden');
      badgeMode.textContent = 'MÔ PHỎNG TRỰC QUAN K02';
    }

    // Reset simulation timeline
    simProgress = 0;
    simPlaying = true;
    updatePlayButtonIcon();

    // Render phase chips
    const phaseChips = document.getElementById('lesson-phase-chips');
    phaseChips.innerHTML = lesson.phases.map((ph, idx) => `
      <button type="button" data-phase-idx="${idx}"
        class="btn-phase-chip px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer bg-white text-slate-700 border-slate-300 hover:bg-green-50 hover:border-green-400">
        ${ph.name}
      </button>
    `).join('');

    // Right half: Text Explanation
    document.getElementById('lesson-command').textContent = lesson.command;
    document.getElementById('lesson-notes').textContent = lesson.notes;

    const stepsContainer = document.getElementById('lesson-steps');
    stepsContainer.innerHTML = lesson.steps.map((st, idx) => `
      <div data-step-idx="${idx}" class="lesson-step-card p-3 rounded-xl border border-slate-200 bg-slate-50/80 hover:border-green-400 transition cursor-pointer">
        <div class="flex items-center justify-between mb-1">
          <span class="text-xs font-bold text-green-800">${st.title}</span>
          <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500">Pha ${idx + 1}</span>
        </div>
        <p class="text-xs text-slate-700 leading-relaxed">${st.desc}</p>
      </div>
    `).join('');

    // User note
    const noteArea = document.getElementById('lesson-user-note');
    noteArea.value = trainingState.notes[lesson.id] || '';

    // Footer navigation
    document.getElementById('lesson-footer-counter').textContent = `Bài ${currentIndex + 1} / ${flat.length}`;
    document.getElementById('btn-prev-lesson').disabled = currentIndex === 0;
    document.getElementById('btn-next-lesson').disabled = currentIndex === flat.length - 1;

    updateTrainingProgressUI();
    renderTrainingSidebar();
    syncPhaseHighlights(lesson, 0);

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function syncPhaseHighlights(lesson, phaseIdx) {
    const phase = lesson.phases[phaseIdx] || lesson.phases[0];
    const indEl = document.getElementById('video-phase-indicator');
    const capEl = document.getElementById('video-phase-caption');
    if (indEl) indEl.textContent = `Pha ${phaseIdx + 1}/${lesson.phases.length}`;
    if (capEl && phase) capEl.textContent = phase.caption;

    document.querySelectorAll('.btn-phase-chip').forEach((chip, i) => {
      if (i === phaseIdx) {
        chip.className = 'btn-phase-chip px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer bg-green-700 text-white border-green-700';
      } else {
        chip.className = 'btn-phase-chip px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer bg-white text-slate-700 border-slate-300 hover:bg-green-50';
      }
    });

    document.querySelectorAll('.lesson-step-card').forEach((card, i) => {
      if (i === phaseIdx) {
        card.classList.add('border-green-500', 'bg-green-50/40', 'shadow-2xs');
      } else {
        card.classList.remove('border-green-500', 'bg-green-50/40', 'shadow-2xs');
      }
    });
  }

  function updatePlayButtonIcon() {
    const btn = document.getElementById('btn-video-play');
    if (!btn) return;
    btn.innerHTML = `<i data-lucide="${simPlaying ? 'pause' : 'play'}" class="w-4 h-4"></i>`;
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* =========================================================================
     PHẦN 3: BỘ VẼ MÔ PHỎNG KỸ CHIẾN THUẬT 60FPS TRÊN CANVAS
     ========================================================================= */
  function drawTacticalSimulation(canvas, simType, progressPct) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(320, Math.floor(rect.width || 480));
    const height = Math.max(180, Math.floor(rect.height || 270));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    const t = progressPct / 100; // 0.0 -> 1.0
    const phaseIdx = t < 0.34 ? 0 : t < 0.68 ? 1 : 2;
    const phaseLocal = t < 0.34 ? t / 0.34 : t < 0.68 ? (t - 0.34) / 0.34 : (t - 0.68) / 0.32;

    // Nền sân tập chiến thuật tối màu có lưới tọa độ
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    const step = 24;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }

    const cx = width / 2;
    const cy = height / 2 + 10;

    // Vẽ minh họa theo từng nhóm bài học
    if (simType.startsWith('martial-')) {
      // Sàn tập võ thuật
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 52, 110, 22, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Vẽ chiến sĩ (bên trái) & Mục tiêu (bên phải)
      const fighterX = cx - 55;
      const targetX = cx + 65;

      // Mục tiêu / Bia tập
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.roundRect(targetX - 14, cy - 42, 28, 86, 10);
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.stroke();

      // Chiến sĩ CSCĐ
      drawStickFighter(ctx, fighterX, cy, simType, phaseIdx, phaseLocal);

      // Hiệu ứng điểm chạm lực
      if (phaseIdx === 1) {
        const impactX = targetX - 16;
        const impactY = simType === 'martial-kick' ? cy - 2 : simType === 'martial-block' ? cy - 28 : cy - 22;
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(impactX, impactY, 8 + phaseLocal * 12, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (simType.startsWith('formation-')) {
      // Sơ đồ chiến thuật giải tán đám đông (Nhìn từ trên cao)
      // Mặt đường
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, cy - 55, width, 110);
      if (simType === 'formation-cross') {
        ctx.fillRect(cx - 55, 0, 110, height);
      }

      // Đám đông mô phỏng (chấm đỏ cam)
      const crowdShift = phaseIdx === 1 ? phaseLocal * 28 : phaseIdx === 2 ? 28 : 0;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.75)';
      for (let i = -3; i <= 3; i++) {
        for (let j = 0; j < 2; j++) {
          const px = cx + 45 + j * 22 + crowdShift + (i % 2) * 6;
          const py = cy + i * 13;
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Đội hình lá chắn CSCĐ (màu xanh lá & viền vàng)
      const advance = phaseIdx === 1 ? phaseLocal * 25 : phaseIdx === 2 ? 25 : 0;
      const baseX = cx - 45 + advance;

      if (simType === 'formation-a') {
        // Đội hình chữ A mũi nhọn
        const ranks = [
          [0, -6], [0, 6],
          [-16, -18], [-16, 18],
          [-32, -30], [-32, 30],
          [-48, -42], [-48, 42]
        ];
        ranks.forEach(([dx, dy]) => drawShieldUnit(ctx, baseX + dx, cy + dy, '#16a34a'));
      } else if (simType === 'formation-cross') {
        // Chốt chặn ngã 3, ngã 4
        for (let i = -3; i <= 3; i++) {
          drawShieldUnit(ctx, cx + 18, cy + i * 13, '#16a34a');
        }
        for (let i = -2; i <= 2; i++) {
          drawShieldUnit(ctx, cx + i * 14, cy - 46, '#2563eb');
          drawShieldUnit(ctx, cx + i * 14, cy + 46, '#2563eb');
        }
      } else {
        // Hàng ngang lá chắn
        for (let i = -3; i <= 3; i++) {
          const gap = (phaseIdx === 2 && (i === 0 || i === 1)) ? (i === 0 ? -8 : 8) : 0;
          drawShieldUnit(ctx, baseX, cy + i * 14 + gap, '#16a34a');
        }
      }
    } else if (simType.startsWith('shooting-')) {
      // Khung ngắm & Tư thế bắn súng AK
      if (simType === 'shooting-aim') {
        // Bia số 4
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(cx, cy - 6, 48, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(cx, cy - 6, 22, 0, Math.PI * 2);
        ctx.fill();

        // Khe ngắm & Đầu ngắm di chuyển vào điểm ngắm đúng
        const swayX = phaseIdx === 0 ? Math.sin(phaseLocal * Math.PI * 2) * 18 : phaseIdx === 1 ? (1 - phaseLocal) * 10 : 0;
        const swayY = phaseIdx === 0 ? Math.cos(phaseLocal * Math.PI * 2) * 10 : phaseIdx === 1 ? (1 - phaseLocal) * 8 : 0;

        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 3;
        // Khe ngắm chữ U
        ctx.beginPath();
        ctx.moveTo(cx - 26 + swayX, cy + 16 + swayY);
        ctx.lineTo(cx - 10 + swayX, cy + 16 + swayY);
        ctx.lineTo(cx - 10 + swayX, cy + 28 + swayY);
        ctx.lineTo(cx + 10 + swayX, cy + 28 + swayY);
        ctx.lineTo(cx + 10 + swayX, cy + 16 + swayY);
        ctx.lineTo(cx + 26 + swayX, cy + 16 + swayY);
        ctx.stroke();

        // Đầu ngắm chính giữa
        ctx.beginPath();
        ctx.moveTo(cx + swayX, cy + 28 + swayY);
        ctx.lineTo(cx + swayX, cy + 15 + swayY);
        ctx.stroke();

        if (phaseIdx === 2) {
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(cx, cy - 2, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Tư thế bắn
        drawShooterStance(ctx, cx, cy, phaseIdx);
      }
    } else if (simType.startsWith('move-')) {
      // Vận động cơ bản: Bò, Trườn, Lê, Khom
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(24, cy + 36);
      ctx.lineTo(width - 24, cy + 36);
      ctx.stroke();

      // Vật che đỡ phía trước
      const coverHeight = simType === 'move-crouch' ? 54 : simType === 'move-crawl' ? 32 : 20;
      ctx.fillStyle = '#334155';
      ctx.fillRect(width - 80, cy + 36 - coverHeight, 36, coverHeight);

      const moveX = 65 + t * (width - 180);
      drawMovementSilhouette(ctx, moveX, cy + 36, simType, t);
    } else {
      // Quân sự & Điều lệnh đội ngũ
      const count = simType === 'drill-squad' ? 5 : 1;
      for (let i = 0; i < count; i++) {
        const px = cx - ((count - 1) * 26) / 2 + i * 26;
        const stepBounce = phaseIdx === 2 ? Math.abs(Math.sin(t * Math.PI * 8)) * 4 : 0;
        drawSoldierDot(ctx, px, cy - stepBounce, i === 0 ? '#f59e0b' : '#22c55e');
      }
    }
  }

  function drawStickFighter(ctx, x, y, type, phaseIdx, local) {
    const ext = phaseIdx === 1 ? Math.sin(local * Math.PI) * 34 : 0;
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';

    // Đầu
    ctx.beginPath(); ctx.arc(x, y - 38, 9, 0, Math.PI * 2); ctx.stroke();
    // Thân
    ctx.beginPath(); ctx.moveTo(x, y - 28); ctx.lineTo(x, y + 6); ctx.stroke();
    // Chân trụ
    ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x - 14, y + 44); ctx.stroke();

    if (type === 'martial-kick') {
      // Chân đá bật ra
      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(x, y + 6);
      ctx.lineTo(x + 16 + ext * 1.1, y - 2 - ext * 0.2);
      ctx.stroke();
      // Hai tay thủ
      ctx.strokeStyle = '#22c55e';
      ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.lineTo(x + 14, y - 30); ctx.stroke();
    } else if (type === 'martial-block') {
      // Chân sau
      ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x + 14, y + 44); ctx.stroke();
      // Tay đỡ gạt lên cao
      ctx.strokeStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(x, y - 22);
      ctx.lineTo(x + 18, y - 34 - ext * 0.4);
      ctx.stroke();
    } else {
      // Đấm thẳng
      ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(x + 14, y + 44); ctx.stroke();
      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(x, y - 22);
      ctx.lineTo(x + 20 + ext * 1.3, y - 22);
      ctx.stroke();
    }
  }

  function drawShieldUnit(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 6);
    ctx.lineTo(x + 6, y + 6);
    ctx.stroke();
  }

  function drawShooterStance(ctx, cx, cy, phaseIdx) {
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    if (phaseIdx === 0) {
      // Nằm bắn
      ctx.beginPath(); ctx.arc(cx + 10, cy + 16, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 45, cy + 28); ctx.lineTo(cx + 5, cy + 24); ctx.stroke();
      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(cx + 5, cy + 18); ctx.lineTo(cx + 52, cy + 18); ctx.stroke();
    } else if (phaseIdx === 1) {
      // Quỳ bắn
      ctx.beginPath(); ctx.arc(cx, cy - 16, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 8); ctx.lineTo(cx - 8, cy + 16); ctx.lineTo(cx + 12, cy + 16); ctx.lineTo(cx + 12, cy + 34); ctx.stroke();
      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(cx - 4, cy - 6); ctx.lineTo(cx + 42, cy - 6); ctx.stroke();
    } else {
      // Đứng bắn
      ctx.beginPath(); ctx.arc(cx, cy - 34, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 26); ctx.lineTo(cx, cy + 6); ctx.lineTo(cx - 10, cy + 36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 6); ctx.lineTo(cx + 12, cy + 36); ctx.stroke();
      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(cx - 4, cy - 22); ctx.lineTo(cx + 42, cy - 22); ctx.stroke();
    }
  }

  function drawMovementSilhouette(ctx, x, groundY, type, t) {
    const wave = Math.sin(t * Math.PI * 10) * 3;
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';

    if (type === 'move-slither') {
      // Trườn sát mặt đất
      ctx.beginPath(); ctx.arc(x + 22, groundY - 7, 6, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 28, groundY - 4); ctx.lineTo(x + 15, groundY - 5 + wave * 0.4); ctx.stroke();
    } else if (type === 'move-crawl') {
      // Bò
      ctx.beginPath(); ctx.arc(x + 18, groundY - 16 + wave * 0.5, 6, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 18, groundY - 14); ctx.lineTo(x + 12, groundY - 15); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 16, groundY - 14); ctx.lineTo(x - 18 + wave, groundY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 8, groundY - 15); ctx.lineTo(x + 10 - wave, groundY); ctx.stroke();
    } else if (type === 'move-drag') {
      // Lê
      ctx.beginPath(); ctx.arc(x + 4, groundY - 22, 6, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, groundY - 15); ctx.lineTo(x - 6, groundY - 4); ctx.lineTo(x + 24, groundY - 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 4, groundY - 12); ctx.lineTo(x - 14 + wave, groundY); ctx.stroke();
    } else {
      // Đi khom thấp / cao
      ctx.beginPath(); ctx.arc(x + 8, groundY - 34 + wave, 7, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 2, groundY - 14); ctx.lineTo(x + 6, groundY - 26 + wave); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 2, groundY - 14); ctx.lineTo(x - 10 - wave, groundY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 2, groundY - 14); ctx.lineTo(x + 10 + wave, groundY); ctx.stroke();
    }
  }

  function drawSoldierDot(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y - 22, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x - 7, y - 13, 14, 24);
    ctx.fillRect(x - 6, y + 12, 4, 16);
    ctx.fillRect(x + 2, y + 12, 4, 16);
  }

  function startSimulationLoop() {
    function tick(timestamp) {
      if (!simLastTimestamp) simLastTimestamp = timestamp;
      const dt = (timestamp - simLastTimestamp) / 1000;
      simLastTimestamp = timestamp;

      const trainingTab = document.getElementById('tab-training');
      const isVisible = trainingTab && !trainingTab.classList.contains('hidden');

      if (isVisible) {
        if (simPlaying) {
          simProgress += dt * 6.67 * simSpeed; // ~15 giây 1 vòng lặp
          if (simProgress >= 100) simProgress = 0;

          const scrubber = document.getElementById('video-scrubber');
          const timeDisplay = document.getElementById('video-time-display');
          if (scrubber) scrubber.value = Math.floor(simProgress);
          if (timeDisplay) {
            const sec = Math.floor((simProgress / 100) * 15);
            timeDisplay.textContent = `00:${String(sec).padStart(2, '0')} / 00:15`;
          }

          const lesson = findLessonById(trainingState.activeLessonId);
          const phaseIdx = simProgress < 34 ? 0 : simProgress < 68 ? 1 : 2;
          syncPhaseHighlights(lesson, phaseIdx);
        }

        const canvas = document.getElementById('tactical-canvas');
        if (canvas && !canvas.classList.contains('hidden')) {
          drawTacticalSimulation(canvas, currentSimType, simProgress);
        }
      }

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* =========================================================================
     PHẦN 4: SỰ KIỆN TƯƠNG TÁC MỤC CÔNG TÁC HUẤN LUYỆN
     ========================================================================= */
  document.getElementById('module-filter-pills')?.addEventListener('click', e => {
    const btn = e.target.closest('.btn-mod-filter');
    if (!btn) return;
    selectedModuleFilter = btn.getAttribute('data-mod-filter');
    renderModuleFilterPills();
    renderTrainingSidebar();
  });

  document.getElementById('training-search')?.addEventListener('input', () => {
    renderTrainingSidebar();
  });

  document.getElementById('btn-toggle-all-modules')?.addEventListener('click', e => {
    if (openModules.size > 0) {
      openModules.clear();
      e.target.textContent = 'Mở rộng tất cả';
    } else {
      TRAINING_CURRICULUM.forEach(m => openModules.add(m.id));
      e.target.textContent = 'Thu gọn tất cả';
    }
    renderTrainingSidebar();
  });

  document.getElementById('training-modules-list')?.addEventListener('click', e => {
    const modBtn = e.target.closest('.btn-toggle-module');
    if (modBtn) {
      const modId = modBtn.getAttribute('data-toggle-module');
      if (openModules.has(modId)) openModules.delete(modId);
      else openModules.add(modId);
      renderTrainingSidebar();
      return;
    }

    const lessonBtn = e.target.closest('.btn-select-lesson');
    if (lessonBtn) {
      const lessonId = lessonBtn.getAttribute('data-select-lesson');
      trainingState.activeLessonId = lessonId;
      saveTrainingState();
      renderActiveLesson(true);

      // Cuộn mượt tới khung bài học trên màn hình nhỏ
      if (window.innerWidth < 1024) {
        document.getElementById('lesson-viewer-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });

  document.getElementById('btn-toggle-complete')?.addEventListener('click', () => {
    const id = trainingState.activeLessonId;
    const idx = trainingState.completedIds.indexOf(id);
    if (idx === -1) {
      trainingState.completedIds.push(id);
      showToast('Đã ghi nhận hoàn thành bài huấn luyện!');
    } else {
      trainingState.completedIds.splice(idx, 1);
      showToast('Đã bỏ đánh dấu hoàn thành bài học', 'warning');
    }
    saveTrainingState();
    renderActiveLesson(false);
  });

  document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
    trainingState.completedIds = [];
    saveTrainingState();
    renderActiveLesson(false);
    showToast('Đã đặt lại tiến độ khóa huấn luyện');
  });

  document.getElementById('btn-prev-lesson')?.addEventListener('click', () => {
    const flat = getAllLessonsFlat();
    const idx = flat.findIndex(l => l.id === trainingState.activeLessonId);
    if (idx > 0) {
      trainingState.activeLessonId = flat[idx - 1].id;
      openModules.add(flat[idx - 1].moduleId);
      saveTrainingState();
      renderActiveLesson(true);
    }
  });

  document.getElementById('btn-next-lesson')?.addEventListener('click', () => {
    const flat = getAllLessonsFlat();
    const idx = flat.findIndex(l => l.id === trainingState.activeLessonId);
    if (idx < flat.length - 1) {
      trainingState.activeLessonId = flat[idx + 1].id;
      openModules.add(flat[idx + 1].moduleId);
      saveTrainingState();
      renderActiveLesson(true);
    }
  });

  // Video Controls
  document.getElementById('btn-video-play')?.addEventListener('click', () => {
    simPlaying = !simPlaying;
    updatePlayButtonIcon();
  });

  document.getElementById('btn-video-restart')?.addEventListener('click', () => {
    simProgress = 0;
    simPlaying = true;
    updatePlayButtonIcon();
  });

  document.getElementById('video-scrubber')?.addEventListener('input', e => {
    simProgress = parseFloat(e.target.value) || 0;
    const lesson = findLessonById(trainingState.activeLessonId);
    const phaseIdx = simProgress < 34 ? 0 : simProgress < 68 ? 1 : 2;
    syncPhaseHighlights(lesson, phaseIdx);
  });

  document.getElementById('btn-video-speed')?.addEventListener('click', e => {
    const speeds = [0.5, 1.0, 1.5];
    const next = speeds[(speeds.indexOf(simSpeed) + 1) % speeds.length];
    simSpeed = next;
    e.target.textContent = `${simSpeed.toFixed(1)}x`;
  });

  document.getElementById('lesson-phase-chips')?.addEventListener('click', e => {
    const chip = e.target.closest('.btn-phase-chip');
    if (!chip) return;
    const idx = parseInt(chip.getAttribute('data-phase-idx'), 10);
    simProgress = idx === 0 ? 5 : idx === 1 ? 45 : 80;
    const lesson = findLessonById(trainingState.activeLessonId);
    syncPhaseHighlights(lesson, idx);
  });

  document.getElementById('lesson-steps')?.addEventListener('click', e => {
    const card = e.target.closest('.lesson-step-card');
    if (!card) return;
    const idx = parseInt(card.getAttribute('data-step-idx'), 10);
    simProgress = idx === 0 ? 5 : idx === 1 ? 45 : 80;
    const lesson = findLessonById(trainingState.activeLessonId);
    syncPhaseHighlights(lesson, idx);
  });

  // Gắn link Video thực tế (YouTube / MP4)
  document.getElementById('btn-custom-video')?.addEventListener('click', () => {
    document.getElementById('custom-video-box')?.classList.toggle('hidden');
  });

  document.getElementById('btn-save-custom-video')?.addEventListener('click', () => {
    const url = document.getElementById('input-custom-video-url').value.trim();
    if (!url) return;
    trainingState.customVideos[trainingState.activeLessonId] = url;
    saveTrainingState();
    document.getElementById('custom-video-box').classList.add('hidden');
    renderActiveLesson(false);
    showToast('Đã gắn video thực tế cho bài học');
  });

  document.getElementById('btn-clear-custom-video')?.addEventListener('click', () => {
    delete trainingState.customVideos[trainingState.activeLessonId];
    saveTrainingState();
    document.getElementById('custom-video-box').classList.add('hidden');
    renderActiveLesson(false);
    showToast('Đã chuyển về chế độ mô phỏng trực quan');
  });

  // Tự động lưu ghi chú học viên
  let noteTimeout = null;
  document.getElementById('lesson-user-note')?.addEventListener('input', e => {
    trainingState.notes[trainingState.activeLessonId] = e.target.value;
    saveTrainingState();
    const savedIndicator = document.getElementById('lesson-note-saved');
    if (savedIndicator) {
      savedIndicator.classList.remove('opacity-0');
      clearTimeout(noteTimeout);
      noteTimeout = setTimeout(() => savedIndicator.classList.add('opacity-0'), 1600);
    }
  });

  /* =========================================================================
     PHẦN 5: DỮ LIỆU & LOGIC QUẢN LÝ QUÂN SỐ, NỘI VỤ, THỂ LỰC (GIỮ NGUYÊN)
     ========================================================================= */
  const DEFAULT_DATA = {
    students: [
      { id: 'HV-0101', name: 'Nguyễn Minh Tuấn', platoon: 1, room: 'P.101', status: 'Có mặt', note: '', run: 12.6, pullup: 16, pushup: 48 },
      { id: 'HV-0102', name: 'Trần Hoàng Nam', platoon: 1, room: 'P.101', status: 'Có mặt', note: '', run: 13.4, pullup: 13, pushup: 40 },
      { id: 'HV-0103', name: 'Lê Quốc Bảo', platoon: 1, room: 'P.102', status: 'Trực gác', note: 'Vọng gác cổng chính', run: 12.9, pullup: 15, pushup: 45 },
      { id: 'HV-0104', name: 'Phạm Đức Anh', platoon: 1, room: 'P.102', status: 'Có mặt', note: '', run: 13.8, pullup: 12, pushup: 38 },
      { id: 'HV-0201', name: 'Võ Thành Đạt', platoon: 2, room: 'P.103', status: 'Có mặt', note: '', run: 12.4, pullup: 18, pushup: 50 },
      { id: 'HV-0202', name: 'Đặng Quang Huy', platoon: 2, room: 'P.103', status: 'Bệnh xá', note: 'Sốt nhẹ, theo dõi', run: 14.1, pullup: 11, pushup: 35 },
      { id: 'HV-0203', name: 'Bùi Văn Khánh', platoon: 2, room: 'P.104', status: 'Có mặt', note: '', run: 13.0, pullup: 15, pushup: 44 },
      { id: 'HV-0204', name: 'Hoàng Gia Hưng', platoon: 2, room: 'P.104', status: 'Có mặt', note: '', run: 13.5, pullup: 13, pushup: 41 },
      { id: 'HV-0301', name: 'Ngô Tấn Phát', platoon: 3, room: 'P.105', status: 'Có mặt', note: '', run: 12.8, pullup: 16, pushup: 46 },
      { id: 'HV-0302', name: 'Đỗ Mạnh Cường', platoon: 3, room: 'P.105', status: 'Công tác/Phép', note: 'Hỗ trợ hậu cần Tiểu đoàn', run: 13.6, pullup: 12, pushup: 39 },
      { id: 'HV-0303', name: 'Huỳnh Nhật Hào', platoon: 3, room: 'P.106', status: 'Có mặt', note: '', run: 14.4, pullup: 10, pushup: 33 },
      { id: 'HV-0304', name: 'Phan Trọng Nghĩa', platoon: 3, room: 'P.106', status: 'Có mặt', note: '', run: 13.1, pullup: 14, pushup: 43 },
      { id: 'HV-0401', name: 'Lý Công Minh', platoon: 4, room: 'P.107', status: 'Có mặt', note: '', run: 12.5, pullup: 17, pushup: 49 },
      { id: 'HV-0402', name: 'Trương Vĩnh Phúc', platoon: 4, room: 'P.107', status: 'Có mặt', note: '', run: 13.3, pullup: 14, pushup: 42 },
      { id: 'HV-0403', name: 'Dương Hải Đăng', platoon: 4, room: 'P.108', status: 'Trực gác', note: 'Trực ban nội vụ', run: 13.9, pullup: 12, pushup: 36 },
      { id: 'HV-0404', name: 'Nguyễn Thái Sơn', platoon: 4, room: 'P.108', status: 'Có mặt', note: '', run: 15.2, pullup: 9, pushup: 28 }
    ],
    rooms: [
      { id: 'P.101', platoon: 1, score: 9.5, c1: 2.5, c2: 2.5, c3: 2.0, c4: 2.5, updated: '06:30' },
      { id: 'P.102', platoon: 1, score: 9.0, c1: 2.5, c2: 2.0, c3: 2.0, c4: 2.5, updated: '06:32' },
      { id: 'P.103', platoon: 2, score: 9.5, c1: 2.5, c2: 2.5, c3: 2.5, c4: 2.0, updated: '06:35' },
      { id: 'P.104', platoon: 2, score: 8.5, c1: 2.0, c2: 2.0, c3: 2.0, c4: 2.5, updated: '06:38' },
      { id: 'P.105', platoon: 3, score: 9.0, c1: 2.5, c2: 2.0, c3: 2.5, c4: 2.0, updated: '06:40' },
      { id: 'P.106', platoon: 3, score: 8.0, c1: 2.0, c2: 2.0, c3: 2.0, c4: 2.0, updated: '06:42' },
      { id: 'P.107', platoon: 4, score: 9.5, c1: 2.5, c2: 2.5, c3: 2.0, c4: 2.5, updated: '06:45' },
      { id: 'P.108', platoon: 4, score: 8.5, c1: 2.0, c2: 2.5, c3: 2.0, c4: 2.0, updated: '06:47' }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.students) && Array.isArray(parsed.rooms)) {
          return parsed;
        }
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  let state = loadState();
  let platoonChart = null;
  let attendanceChart = null;

  function showToast(msg, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    const bg = type === 'success' ? 'bg-green-800 border-green-600' : type === 'warning' ? 'bg-amber-600 border-amber-400' : 'bg-slate-800 border-slate-600';
    el.className = `toast-anim px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-medium shadow-lg border ${bg} flex items-center gap-2`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function getFitnessGrade(run, pullup, pushup) {
    if (run <= 13.0 && pullup >= 15 && pushup >= 45) return 'Giỏi';
    if (run <= 14.0 && pullup >= 12 && pushup >= 36) return 'Khá';
    if (run <= 15.0 && pullup >= 10 && pushup >= 30) return 'Đạt';
    return 'Chưa đạt';
  }

  function renderQR(containerEl, text, size = 80) {
    if (!containerEl) return;
    containerEl.innerHTML = '';
    if (typeof window.QRCode === 'function') {
      new window.QRCode(containerEl, {
        text: text,
        width: size,
        height: size,
        colorDark: '#0f172a',
        colorLight: '#ffffff'
      });
    } else {
      containerEl.innerHTML = `<div class="text-[10px] font-mono text-center text-slate-600 p-2 border border-dashed border-slate-400 rounded">QR<br/>${text.slice(0, 12)}</div>`;
    }
  }

  function updateClock() {
    const clockEl = document.getElementById('live-clock');
    if (!clockEl) return;
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    clockEl.textContent =
      `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} • ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
  }

  function computePlatoonStats() {
    return [1, 2, 3, 4].map(p => {
      const members = state.students.filter(s => s.platoon === p);
      const present = members.filter(s => s.status === 'Có mặt').length;
      const pRooms = state.rooms.filter(r => r.platoon === p);
      const avgInterior = pRooms.length ? pRooms.reduce((acc, r) => acc + r.score, 0) / pRooms.length : 0;
      const fitPass = members.filter(s => getFitnessGrade(s.run, s.pullup, s.pushup) !== 'Chưa đạt').length;
      const fitPct = members.length ? Math.round((fitPass / members.length) * 100) : 0;
      const presentPct = members.length ? Math.round((present / members.length) * 100) : 0;
      const composite = (avgInterior * 6) + (presentPct * 0.2) + (fitPct * 0.2);
      return {
        platoon: p,
        total: members.length,
        present,
        presentPct,
        avgInterior: Number(avgInterior.toFixed(2)),
        fitPass,
        fitPct,
        composite: Number(composite.toFixed(1))
      };
    });
  }

  function renderOverview() {
    const total = state.students.length;
    const present = state.students.filter(s => s.status === 'Có mặt').length;
    const sick = state.students.filter(s => s.status === 'Bệnh xá').length;
    const guard = state.students.filter(s => s.status === 'Trực gác').length;
    const leave = state.students.filter(s => s.status === 'Công tác/Phép').length;
    const absent = total - present;
    const avgInterior = state.rooms.length
      ? (state.rooms.reduce((a, r) => a + r.score, 0) / state.rooms.length).toFixed(1)
      : '0.0';

    document.getElementById('kpi-total').textContent = total;
    document.getElementById('kpi-present').textContent = present;
    document.getElementById('kpi-present-pct').textContent = `${total ? Math.round((present / total) * 100) : 0}% quân số`;
    document.getElementById('kpi-absent').textContent = absent;
    document.getElementById('kpi-absent-detail').textContent = `${sick} bệnh xá • ${guard} trực gác • ${leave} công tác/phép`;
    document.getElementById('kpi-interior-avg').textContent = avgInterior;

    const stats = computePlatoonStats();
    const sorted = [...stats].sort((a, b) => b.composite - a.composite);
    const tbody = document.getElementById('ranking-tbody');
    tbody.innerHTML = sorted.map((st, idx) => {
      const medal = idx === 0 ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-slate-100 text-slate-700 border-slate-200';
      return `
        <tr class="hover:bg-slate-50">
          <td class="px-5 py-3">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${medal}">Hạng ${idx + 1}</span>
          </td>
          <td class="px-5 py-3 font-semibold text-slate-900">Trung đội ${st.platoon}</td>
          <td class="px-5 py-3">${st.present}/${st.total} (${st.presentPct}%)</td>
          <td class="px-5 py-3 font-semibold text-blue-700">${st.avgInterior} / 10</td>
          <td class="px-5 py-3">${st.fitPass}/${st.total} (${st.fitPct}%)</td>
          <td class="px-5 py-3 font-extrabold text-green-700">${st.composite} đ</td>
        </tr>
      `;
    }).join('');

    if (typeof window.Chart === 'function') {
      const canvas1 = document.getElementById('chart-platoons');
      if (canvas1) {
        if (platoonChart) platoonChart.destroy();
        platoonChart = new window.Chart(canvas1.getContext('2d'), {
          type: 'bar',
          data: {
            labels: stats.map(s => `Trung đội ${s.platoon}`),
            datasets: [
              {
                label: 'Điểm Nội vụ TB (x10%)',
                data: stats.map(s => Number((s.avgInterior * 10).toFixed(1))),
                backgroundColor: '#15803d',
                borderRadius: 6
              },
              {
                label: 'Tỷ lệ Thể lực Đạt (%)',
                data: stats.map(s => s.fitPct),
                backgroundColor: '#d97706',
                borderRadius: 6
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, max: 100 } }
          }
        });
      }

      const canvas2 = document.getElementById('chart-attendance');
      if (canvas2) {
        if (attendanceChart) attendanceChart.destroy();
        attendanceChart = new window.Chart(canvas2.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: ['Có mặt', 'Trực gác', 'Bệnh xá', 'Công tác/Phép'],
            datasets: [{
              data: [present, guard, sick, leave],
              backgroundColor: ['#15803d', '#2563eb', '#dc2626', '#d97706'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
          }
        });
      }
    }
  }

  function getStatusBadgeClass(status) {
    switch (status) {
      case 'Có mặt': return 'bg-green-100 text-green-800 border-green-300';
      case 'Bệnh xá': return 'bg-red-100 text-red-800 border-red-300';
      case 'Trực gác': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-amber-100 text-amber-800 border-amber-300';
    }
  }

  function renderRoster() {
    const q = document.getElementById('search-student').value.trim().toLowerCase();
    const pFilter = document.getElementById('filter-platoon').value;
    const sFilter = document.getElementById('filter-status').value;

    const filtered = state.students.filter(s => {
      const matchQ = !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
      const matchP = pFilter === 'ALL' || String(s.platoon) === pFilter;
      const matchS = sFilter === 'ALL' || s.status === sFilter;
      return matchQ && matchP && matchS;
    });

    const tbody = document.getElementById('roster-tbody');
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="px-4 py-8 text-center text-slate-500">Không tìm thấy học viên phù hợp bộ lọc.</td></tr>`;
      return;
    }

    const statuses = ['Có mặt', 'Bệnh xá', 'Trực gác', 'Công tác/Phép'];
    tbody.innerHTML = filtered.map(s => `
      <tr class="hover:bg-slate-50">
        <td class="px-4 py-3 font-mono text-xs font-semibold text-slate-600">${s.id}</td>
        <td class="px-4 py-3 font-semibold text-slate-900">${s.name}</td>
        <td class="px-4 py-3 text-slate-600">TĐ ${s.platoon} • ${s.room}</td>
        <td class="px-4 py-3">
          <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadgeClass(s.status)}">${s.status}</span>
        </td>
        <td class="px-4 py-3">
          <div class="flex flex-wrap gap-1">
            ${statuses.map(st => `
              <button type="button" data-student-id="${s.id}" data-new-status="${st}"
                class="btn-set-status px-2 py-1 rounded text-[11px] font-medium border transition cursor-pointer ${s.status === st ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'}">
                ${st}
              </button>
            `).join('')}
          </div>
        </td>
        <td class="px-4 py-3">
          <input type="text" data-note-id="${s.id}" value="${s.note || ''}" placeholder="Ghi chú lý do..."
            class="input-student-note w-full min-w-[140px] px-2 py-1 text-xs border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-green-600" />
        </td>
      </tr>
    `).join('');
  }

  function populateRoomSelect() {
    const sel = document.getElementById('select-room');
    const currentVal = sel.value;
    sel.innerHTML = state.rooms.map(r => `<option value="${r.id}">${r.id} (Trung đội ${r.platoon})</option>`).join('');
    if (currentVal && state.rooms.some(r => r.id === currentVal)) {
      sel.value = currentVal;
    }
    loadRoomIntoForm(sel.value);
  }

  function loadRoomIntoForm(roomId) {
    const room = state.rooms.find(r => r.id === roomId) || state.rooms[0];
    if (!room) return;
    document.getElementById('crit-1').value = room.c1;
    document.getElementById('crit-2').value = room.c2;
    document.getElementById('crit-3').value = room.c3;
    document.getElementById('crit-4').value = room.c4;
    updateInteriorPreview();
    document.getElementById('room-current-info').textContent = `Điểm gần nhất: ${room.score}/10 (cập nhật lúc ${room.updated})`;
    renderQR(document.getElementById('room-qr-box'), `K02-NOIVU-${room.id}-TD${room.platoon}`, 78);
  }

  function updateInteriorPreview() {
    const c1 = parseFloat(document.getElementById('crit-1').value);
    const c2 = parseFloat(document.getElementById('crit-2').value);
    const c3 = parseFloat(document.getElementById('crit-3').value);
    const c4 = parseFloat(document.getElementById('crit-4').value);
    document.getElementById('val-c1').textContent = `${c1.toFixed(1)} / 2.5`;
    document.getElementById('val-c2').textContent = `${c2.toFixed(1)} / 2.5`;
    document.getElementById('val-c3').textContent = `${c3.toFixed(1)} / 2.5`;
    document.getElementById('val-c4').textContent = `${c4.toFixed(1)} / 2.5`;
    document.getElementById('interior-total-preview').textContent = (c1 + c2 + c3 + c4).toFixed(1);
  }

  function renderRoomsGrid() {
    const grid = document.getElementById('rooms-grid');
    grid.innerHTML = state.rooms.map(r => {
      const color = r.score >= 9.0 ? 'border-green-300 bg-green-50/50' : r.score >= 8.0 ? 'border-blue-200 bg-blue-50/40' : 'border-amber-300 bg-amber-50/50';
      return `
        <div class="p-3.5 rounded-xl border ${color} flex items-center justify-between">
          <div>
            <p class="font-bold text-slate-900 text-sm">${r.id}</p>
            <p class="text-xs text-slate-500">Trung đội ${r.platoon} • ${r.updated}</p>
          </div>
          <div class="text-right">
            <span class="text-lg font-extrabold text-slate-900">${r.score.toFixed(1)}</span>
            <span class="text-[11px] text-slate-500 block">/ 10 đ</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function populateFitnessSelect() {
    const sel = document.getElementById('fit-student');
    const prev = sel.value;
    sel.innerHTML = state.students.map(s => `<option value="${s.id}">${s.id} - ${s.name} (TĐ ${s.platoon})</option>`).join('');
    if (prev && state.students.some(s => s.id === prev)) sel.value = prev;
    loadStudentFitnessToForm(sel.value);
  }

  function loadStudentFitnessToForm(studentId) {
    const st = state.students.find(s => s.id === studentId);
    if (!st) return;
    document.getElementById('fit-run').value = st.run;
    document.getElementById('fit-pullup').value = st.pullup;
    document.getElementById('fit-pushup').value = st.pushup;
    updateFitnessPreview();
  }

  function updateFitnessPreview() {
    const run = parseFloat(document.getElementById('fit-run').value) || 0;
    const pull = parseInt(document.getElementById('fit-pullup').value, 10) || 0;
    const push = parseInt(document.getElementById('fit-pushup').value, 10) || 0;
    const grade = getFitnessGrade(run, pull, push);
    const el = document.getElementById('fit-grade-preview');
    el.textContent = grade;
    el.className = grade === 'Giỏi' ? 'font-bold text-green-700' : grade === 'Khá' ? 'font-bold text-blue-700' : grade === 'Đạt' ? 'font-bold text-amber-600' : 'font-bold text-red-600';
  }

  function renderFitnessTable() {
    const tbody = document.getElementById('fitness-tbody');
    tbody.innerHTML = state.students.map(s => {
      const grade = getFitnessGrade(s.run, s.pullup, s.pushup);
      const badge = grade === 'Giỏi' ? 'bg-green-100 text-green-800' : grade === 'Khá' ? 'bg-blue-100 text-blue-800' : grade === 'Đạt' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800';
      return `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2 font-medium text-slate-900">${s.name}</td>
          <td class="px-3 py-2">${s.run}p</td>
          <td class="px-3 py-2">${s.pullup}</td>
          <td class="px-3 py-2">${s.pushup}</td>
          <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${badge}">${grade}</span></td>
        </tr>
      `;
    }).join('');
  }

  function renderQRGallery() {
    const items = [
      { id: 'qr-gal-1', title: 'Bảng tin Lịch Huấn luyện', desc: 'Dán tại Bảng tin Đại đội', code: 'K02-LICH-TUAN-DD1' },
      { id: 'qr-gal-2', title: 'Quy chuẩn Nội vụ 4 Tiêu chí', desc: 'Dán tại cửa Phòng ở', code: 'K02-NOIVU-CHUAN' },
      { id: 'qr-gal-3', title: 'Phiếu chấm Phòng 101 - TĐ1', desc: 'Quét để chấm nội vụ nhanh', code: 'K02-NOIVU-P101-TD1' },
      { id: 'qr-gal-4', title: 'Điểm danh Thao trường', desc: 'Cán bộ trực ban thao trường', code: 'K02-DIEMDANH-THAOTRUONG' }
    ];
    const gallery = document.getElementById('qr-gallery');
    gallery.innerHTML = items.map(it => `
      <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col items-center text-center gap-2.5">
        <div id="${it.id}" class="bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs"></div>
        <div>
          <h3 class="text-sm font-bold text-slate-900">${it.title}</h3>
          <p class="text-xs text-slate-500">${it.desc}</p>
        </div>
      </div>
    `).join('');
    items.forEach(it => renderQR(document.getElementById(it.id), it.code, 108));
  }

  function renderAll() {
    renderOverview();
    renderRoster();
    renderRoomsGrid();
    renderFitnessTable();
    populateRoomSelect();
    populateFitnessSelect();
  }

  // Chuyển Tab với hiệu ứng mượt
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.add('hidden');
        p.classList.remove('panel-anim');
      });
      const activePanel = document.getElementById(`tab-${target}`);
      if (activePanel) {
        activePanel.classList.remove('hidden');
        void activePanel.offsetWidth;
        activePanel.classList.add('panel-anim');
      }
      if (target === 'overview') renderOverview();
    });
  });

  document.getElementById('btn-go-inspection').addEventListener('click', () => {
    document.querySelector('.tab-btn[data-tab="inspection"]').click();
  });

  document.getElementById('search-student').addEventListener('input', renderRoster);
  document.getElementById('filter-platoon').addEventListener('change', renderRoster);
  document.getElementById('filter-status').addEventListener('change', renderRoster);

  document.getElementById('roster-tbody').addEventListener('click', e => {
    const btn = e.target.closest('.btn-set-status');
    if (!btn) return;
    const id = btn.getAttribute('data-student-id');
    const newStatus = btn.getAttribute('data-new-status');
    const st = state.students.find(s => s.id === id);
    if (st) {
      st.status = newStatus;
      saveState();
      renderRoster();
      renderOverview();
      showToast(`Đã cập nhật ${st.name}: ${newStatus}`);
    }
  });

  document.getElementById('roster-tbody').addEventListener('change', e => {
    if (!e.target.classList.contains('input-student-note')) return;
    const id = e.target.getAttribute('data-note-id');
    const st = state.students.find(s => s.id === id);
    if (st) {
      st.note = e.target.value.trim();
      saveState();
      showToast(`Đã lưu ghi chú cho ${st.name}`);
    }
  });

  const modalAdd = document.getElementById('modal-add-student');
  document.getElementById('btn-open-add-student').addEventListener('click', () => modalAdd.classList.remove('hidden'));
  document.getElementById('btn-close-add').addEventListener('click', () => modalAdd.classList.add('hidden'));
  document.getElementById('btn-cancel-add').addEventListener('click', () => modalAdd.classList.add('hidden'));
  document.getElementById('form-add-student').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('new-name').value.trim();
    const platoon = parseInt(document.getElementById('new-platoon').value, 10);
    const room = document.getElementById('new-room').value;
    if (!name) return;
    const newId = `HV-0${platoon}${String(state.students.length + 1).padStart(2, '0')}`;
    state.students.unshift({ id: newId, name, platoon, room, status: 'Có mặt', note: '', run: 13.5, pullup: 12, pushup: 38 });
    saveState();
    modalAdd.classList.add('hidden');
    document.getElementById('form-add-student').reset();
    renderAll();
    showToast(`Đã thêm học viên ${name} (${newId})`);
  });

  document.getElementById('btn-export-csv').addEventListener('click', () => {
    const header = 'MaHV,HoTen,TrungDoi,Phong,TrangThai,GhiChu,Chay3000m,XaDon,ChongDay\n';
    const rows = state.students.map(s =>
      `"${s.id}","${s.name}",${s.platoon},"${s.room}","${s.status}","${(s.note || '').replace(/"/g, '""')}",${s.run},${s.pullup},${s.pushup}`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quan_so_dai_doi_k02.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất file CSV danh sách quân số');
  });

  document.getElementById('select-room').addEventListener('change', e => loadRoomIntoForm(e.target.value));
  ['crit-1', 'crit-2', 'crit-3', 'crit-4'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateInteriorPreview);
  });

  document.getElementById('btn-simulate-qr').addEventListener('click', () => {
    const rooms = state.rooms;
    const currentIdx = rooms.findIndex(r => r.id === document.getElementById('select-room').value);
    const nextRoom = rooms[(currentIdx + 1) % rooms.length];
    document.getElementById('select-room').value = nextRoom.id;
    loadRoomIntoForm(nextRoom.id);
    showToast(`Đã quét mã QR ${nextRoom.id} (Trung đội ${nextRoom.platoon})`, 'warning');
  });

  document.getElementById('form-interior').addEventListener('submit', e => {
    e.preventDefault();
    const roomId = document.getElementById('select-room').value;
    const room = state.rooms.find(r => r.id === roomId);
    if (!room) return;
    room.c1 = parseFloat(document.getElementById('crit-1').value);
    room.c2 = parseFloat(document.getElementById('crit-2').value);
    room.c3 = parseFloat(document.getElementById('crit-3').value);
    room.c4 = parseFloat(document.getElementById('crit-4').value);
    room.score = Number((room.c1 + room.c2 + room.c3 + room.c4).toFixed(1));
    const now = new Date();
    room.updated = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    saveState();
    renderRoomsGrid();
    renderOverview();
    loadRoomIntoForm(roomId);
    showToast(`Đã lưu điểm Nội vụ ${roomId}: ${room.score}/10`);
  });

  document.getElementById('fit-student').addEventListener('change', e => loadStudentFitnessToForm(e.target.value));
  ['fit-run', 'fit-pullup', 'fit-pushup'].forEach(id => {
    document.getElementById(id).addEventListener('input', updateFitnessPreview);
  });
  document.getElementById('form-fitness').addEventListener('submit', e => {
    e.preventDefault();
    const stId = document.getElementById('fit-student').value;
    const st = state.students.find(s => s.id === stId);
    if (!st) return;
    st.run = parseFloat(document.getElementById('fit-run').value);
    st.pullup = parseInt(document.getElementById('fit-pullup').value, 10);
    st.pushup = parseInt(document.getElementById('fit-pushup').value, 10);
    saveState();
    renderFitnessTable();
    renderOverview();
    showToast(`Đã cập nhật thể lực ${st.name}: ${getFitnessGrade(st.run, st.pullup, st.pushup)}`);
  });

  const modalBriefing = document.getElementById('modal-briefing');
  document.getElementById('btn-briefing').addEventListener('click', () => {
    const total = state.students.length;
    const present = state.students.filter(s => s.status === 'Có mặt').length;
    const absentList = state.students.filter(s => s.status !== 'Có mặt');
    const avgInterior = (state.rooms.reduce((a, r) => a + r.score, 0) / state.rooms.length).toFixed(1);
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    const lines = [
      `BÁO CÁO QUÂN SỐ & NỘI VỤ GIAO BAN NGÀY ${dateStr}`,
      `Đơn vị: Đại đội 1 - Tiểu đoàn 2 (Trung tâm Huấn luyện K02)`,
      `--------------------------------------------------`,
      `- Tổng quân số: ${total} đ/c`,
      `- Có mặt huấn luyện: ${present} đ/c (${total ? Math.round((present / total) * 100) : 0}%)`,
      `- Vắng mặt: ${absentList.length} đ/c`,
      ...absentList.map(s => `  + ${s.name} (TĐ${s.platoon}): ${s.status}${s.note ? ' - ' + s.note : ''}`),
      `- Điểm Nội vụ TB toàn Đại đội: ${avgInterior}/10.0`,
      `--------------------------------------------------`,
      `Trực ban Đại đội lập báo cáo.`
    ];
    document.getElementById('briefing-text').value = lines.join('\n');
    modalBriefing.classList.remove('hidden');
  });
  document.getElementById('btn-close-briefing').addEventListener('click', () => modalBriefing.classList.add('hidden'));
  document.getElementById('btn-copy-briefing').addEventListener('click', () => {
    const ta = document.getElementById('briefing-text');
    ta.select();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(ta.value).catch(() => document.execCommand('copy'));
    } else {
      document.execCommand('copy');
    }
    showToast('Đã sao chép báo cáo giao ban vào bộ nhớ tạm');
  });

  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    state = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveState();
    renderAll();
    showToast('Đã khôi phục dữ liệu mẫu ban đầu');
  });

  // Khởi chạy toàn bộ hệ thống
  try {
    updateClock();
    setInterval(updateClock, 1000);
    renderModuleFilterPills();
    renderActiveLesson(false);
    startSimulationLoop();
    renderAll();
    renderQRGallery();
  } catch (err) {
    console.error('Lỗi khởi tạo:', err);
  }

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
});
/* =========================================================================
     PLUG-IN: HỆ THỐNG ĐẶT CÂU HỎI & PHẢN HỒI CÁN BỘ HUẤN LUYỆN
     ========================================================================= */
  (function initTrainingQAPlugin() {
    const QA_STORAGE_KEY = 'dai_doi_so_k02_qa_v1';
    const qaSection = document.getElementById('training-qa-section');
    if (!qaSection) return; // Bỏ qua nếu chưa dán HTML

    const DEFAULT_QA_ITEMS = [
      {
        id: 'QA-1001',
        lessonId: 'vt-dam',
        lessonLabel: 'Bài 1.1: Kỹ thuật Đấm cơ bản',
        studentName: 'Nguyễn Minh Tuấn (TĐ 1)',
        question: 'Thưa cán bộ, khi tung đòn đấm thẳng tay phải thì gót chân phải nhấc lên hay giữ nguyên trên mặt đất ạ?',
        status: 'answered',
        answer: 'Nhấc nhẹ gót chân sau và xoay mũi chân theo hướng đấm để truyền lực từ hông lên vai, giữ đầu gối hơi chùng để không bị lao người về trước.',
        officerName: 'Trung úy Lê Hoàng (CB Huấn luyện)',
        createdAt: '08:15 • 14/12/2026'
      },
      {
        id: 'QA-1002',
        lessonId: 'gt-chu-a',
        lessonLabel: 'Bài 2.1: Đội hình Chữ A',
        studentName: 'Võ Thành Đạt (TĐ 2)',
        question: 'Khi đội hình chữ A tiến qua ngã tư có đường hẹp thì hai cánh tự động thu hẹp góc hay giữ nguyên cự ly 0,6m ạ?',
        status: 'pending',
        answer: '',
        officerName: '',
        createdAt: '09:40 • 14/12/2026'
      }
    ];

    function loadQAList() {
      try {
        const raw = localStorage.getItem(QA_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(DEFAULT_QA_ITEMS));
    }

    function saveQAList(list) {
      try {
        localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(list));
      } catch (e) {}
    }

    let qaList = loadQAList();
    let qaScope = 'lesson'; // 'lesson' | 'all'
    let replyingId = null;

    function getCurrentLessonContext() {
      const activeId = (typeof trainingState !== 'undefined' && trainingState.activeLessonId)
        ? trainingState.activeLessonId
        : 'vt-dam';
      const titleText = document.getElementById('lesson-title')?.textContent?.trim() || 'Bài học hiện tại';
      const modText = document.getElementById('lesson-breadcrumb')?.textContent?.replace(/\s+/g, ' ').trim() || '';
      return { id: activeId, label: modText ? `${modText} – ${titleText}` : titleText, shortTitle: titleText };
    }

    function populateQAStudents() {
      const sel = document.getElementById('qa-student-select');
      if (!sel) return;
      const students = (typeof state !== 'undefined' && Array.isArray(state.students)) ? state.students : [];
      if (students.length) {
        sel.innerHTML = students.map(s =>
          `<option value="${s.name} (TĐ ${s.platoon})">${s.id} - ${s.name} (Trung đội ${s.platoon})</option>`
        ).join('');
      } else {
        sel.innerHTML = `<option value="Học viên Đại đội 4">Học viên Đại đội 4</option>`;
      }
    }

    function escapeHTML(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function renderQASection() {
      const ctx = getCurrentLessonContext();
      const tagEl = document.getElementById('qa-current-lesson-tag');
      if (tagEl) tagEl.textContent = ctx.shortTitle;

      const pendingTotal = qaList.filter(q => q.status === 'pending').length;
      const badgeEl = document.getElementById('qa-pending-badge');
      if (badgeEl) {
        badgeEl.textContent = `${pendingTotal} câu chờ giải đáp`;
        badgeEl.className = pendingTotal > 0
          ? 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200'
          : 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200';
      }

      const filtered = qaScope === 'lesson'
        ? qaList.filter(q => q.lessonId === ctx.id)
        : qaList;

      const listEl = document.getElementById('qa-list-container');
      if (!listEl) return;

      if (!filtered.length) {
        listEl.innerHTML = `
          <div class="p-4 rounded-xl border border-dashed border-slate-300 bg-white text-center text-xs text-slate-500">
            Chưa có câu hỏi nào trong mục này. Học viên có thể nhập thắc mắc ở khung phía trên để gửi tới cán bộ huấn luyện.
          </div>
        `;
        return;
      }

      listEl.innerHTML = filtered.map(item => {
        const isAnswered = item.status === 'answered';
        const statusBadge = isAnswered
          ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-100 text-green-800 border border-green-200">Đã phản hồi</span>`
          : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 border border-amber-200">Đã chuyển cán bộ • Chờ trả lời</span>`;

        const replyFormHtml = replyingId === item.id ? `
          <div class="mt-2.5 pt-2.5 border-t border-slate-200 space-y-2 lesson-switch-anim">
            <textarea id="qa-reply-input-${item.id}" rows="2" placeholder="Nhập nội dung giải đáp của Cán bộ huấn luyện..."
              class="w-full p-2 text-xs border border-green-400 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-600">${escapeHTML(item.answer)}</textarea>
            <div class="flex justify-end gap-1.5">
              <button type="button" data-qa-cancel-reply="${item.id}" class="px-2.5 py-1 rounded text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer">Hủy</button>
              <button type="button" data-qa-save-reply="${item.id}" class="px-3 py-1 rounded text-xs font-semibold bg-green-700 hover:bg-green-800 text-white cursor-pointer">Lưu giải đáp</button>
            </div>
          </div>
        ` : '';

        const answerBlockHtml = isAnswered ? `
          <div class="mt-2.5 p-2.5 rounded-lg bg-green-50/80 border border-green-200 text-xs space-y-1">
            <div class="flex items-center justify-between text-green-900 font-bold">
              <span>↳ ${escapeHTML(item.officerName || 'Cán bộ Huấn luyện')}</span>
            </div>
            <p class="text-slate-800 leading-relaxed">${escapeHTML(item.answer)}</p>
          </div>
        ` : '';

        return `
          <div class="p-3.5 rounded-xl border border-slate-200 bg-white shadow-2xs lesson-switch-anim">
            <div class="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
              <div class="flex items-center gap-2 text-xs">
                <span class="font-bold text-slate-900">${escapeHTML(item.studentName)}</span>
                <span class="text-slate-400">•</span>
                <span class="text-[11px] text-slate-500">${escapeHTML(item.createdAt)}</span>
              </div>
              ${statusBadge}
            </div>

            ${qaScope === 'all' ? `<p class="text-[11px] font-semibold text-green-700 mb-1">${escapeHTML(item.lessonLabel)}</p>` : ''}

            <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${escapeHTML(item.question)}</p>

            ${answerBlockHtml}
            ${replyFormHtml}

            <div class="mt-2 flex items-center justify-end gap-3 text-[11px]">
              <button type="button" data-qa-open-reply="${item.id}" class="font-semibold text-green-700 hover:text-green-900 cursor-pointer">
                ${isAnswered ? 'Sửa giải đáp' : 'Cán bộ trả lời'}
              </button>
              <button type="button" data-qa-delete="${item.id}" class="text-slate-400 hover:text-red-600 cursor-pointer">
                Xóa
              </button>
            </div>
          </div>
        `;
      }).join('');

      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    // Gửi câu hỏi mới
    document.getElementById('form-training-qa')?.addEventListener('submit', e => {
      e.preventDefault();
      const inputEl = document.getElementById('qa-question-input');
      const studentEl = document.getElementById('qa-student-select');
      const questionText = inputEl.value.trim();
      if (!questionText) return;

      const ctx = getCurrentLessonContext();
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())} • ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;

      qaList.unshift({
        id: 'QA-' + Date.now(),
        lessonId: ctx.id,
        lessonLabel: ctx.label,
        studentName: studentEl ? studentEl.value : 'Học viên Đại đội 1',
        question: questionText,
        status: 'pending',
        answer: '',
        officerName: '',
        createdAt: timeStr
      });

      saveQAList(qaList);
      inputEl.value = '';
      renderQASection();

      if (typeof showToast === 'function') {
        showToast('Đã chuyển câu hỏi tới Cán bộ huấn luyện phụ trách!');
      }
    });

    // Chuyển bộ lọc: Bài học này / Toàn khóa học
    qaSection.addEventListener('click', e => {
      const scopeBtn = e.target.closest('.btn-qa-scope');
      if (scopeBtn) {
        qaScope = scopeBtn.getAttribute('data-qa-scope');
        qaSection.querySelectorAll('.btn-qa-scope').forEach(b => {
          const active = b.getAttribute('data-qa-scope') === qaScope;
          b.className = active
            ? 'btn-qa-scope px-2.5 py-1 rounded-md font-semibold bg-white text-slate-900 shadow-2xs cursor-pointer transition'
            : 'btn-qa-scope px-2.5 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900 cursor-pointer transition';
        });
        renderQASection();
        return;
      }

      const openReplyBtn = e.target.closest('[data-qa-open-reply]');
      if (openReplyBtn) {
        replyingId = openReplyBtn.getAttribute('data-qa-open-reply');
        renderQASection();
        return;
      }

      const cancelReplyBtn = e.target.closest('[data-qa-cancel-reply]');
      if (cancelReplyBtn) {
        replyingId = null;
        renderQASection();
        return;
      }

      const saveReplyBtn = e.target.closest('[data-qa-save-reply]');
      if (saveReplyBtn) {
        const id = saveReplyBtn.getAttribute('data-qa-save-reply');
        const replyText = document.getElementById(`qa-reply-input-${id}`)?.value.trim();
        if (!replyText) return;
        const target = qaList.find(q => q.id === id);
        if (target) {
          target.answer = replyText;
          target.status = 'answered';
          target.officerName = 'Cán bộ Huấn luyện Đại đội 1';
          saveQAList(qaList);
          replyingId = null;
          renderQASection();
          if (typeof showToast === 'function') showToast('Đã lưu phản hồi giải đáp cho học viên');
        }
        return;
      }

      const deleteBtn = e.target.closest('[data-qa-delete]');
      if (deleteBtn) {
        const id = deleteBtn.getAttribute('data-qa-delete');
        qaList = qaList.filter(q => q.id !== id);
        saveQAList(qaList);
        renderQASection();
        if (typeof showToast === 'function') showToast('Đã xóa câu hỏi', 'warning');
      }
    });

    // Tự động đồng bộ khi học viên chuyển sang bài học khác
    const lessonTitleEl = document.getElementById('lesson-title');
    if (lessonTitleEl && typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(() => renderQASection());
      observer.observe(lessonTitleEl, { childList: true, characterData: true, subtree: true });
    }

    // Khởi tạo ban đầu
    populateQAStudents();
    renderQASection();
  })();
  /* =========================================================================
     PLUG-IN: KIỂM KÊ QUÂN TƯ TRANG, NHẬP / XUẤT KHO & NGƯỜI CHỊU TRÁCH NHIỆM
     ========================================================================= */
  (function initInventoryPlugin() {
    const INV_STORAGE_KEY = 'dai_doi_so_k02_inventory_v1';
    const invPanel = document.getElementById('tab-inventory');
    if (!invPanel) return;

    const DEFAULT_INVENTORY = {
      items: [
        { id: 'QT-01', name: 'Dùi cui', category: 'Công cụ hỗ trợ', unit: 'Cây', stock: 36, issued: 4, minStock: 10 },
        { id: 'QT-02', name: 'Lá chắn', category: 'Trang bị bảo hộ', unit: 'Cái', stock: 28, issued: 4, minStock: 8 },
        { id: 'QT-03', name: 'Áo mang công cụ', category: 'Trang bị bảo hộ', unit: 'Cái', stock: 32, issued: 8, minStock: 10 },
        { id: 'QT-04', name: 'Mũ cảnh sát cơ động', category: 'Trang bị bảo hộ', unit: 'Cái', stock: 34, issued: 6, minStock: 10 },
        { id: 'QT-05', name: 'Súng AK báng gỗ', category: 'Vũ khí', unit: 'Khẩu', stock: 22, issued: 2, minStock: 6 },
        { id: 'QT-06', name: 'Áo chống đâm', category: 'Trang bị bảo hộ', unit: 'Cái', stock: 18, issued: 2, minStock: 5 },
        { id: 'QT-07', name: 'Ốp lót tay', category: 'Trang bị bảo hộ', unit: 'Bộ', stock: 26, issued: 4, minStock: 8 },
        { id: 'QT-08', name: 'Ốp lót chân', category: 'Trang bị bảo hộ', unit: 'Bộ', stock: 26, issued: 4, minStock: 8 },
        { id: 'QT-09', name: 'Mặt nạ phòng độc', category: 'Trang bị bảo hộ', unit: 'Cái', stock: 20, issued: 0, minStock: 6 },
        { id: 'QT-10', name: 'Súng ngắn HS9', category: 'Vũ khí', unit: 'Khẩu', stock: 6, issued: 2, minStock: 3 },
        { id: 'QT-11', name: 'Gậy tông pha', category: 'Công cụ hỗ trợ', unit: 'Cây', stock: 24, issued: 6, minStock: 8 }
      ],
      logs: [
        {
          id: 'PX-1002',
          type: 'out',
          inReason: '',
          itemId: 'QT-02',
          itemName: 'Lá chắn',
          unit: 'Cái',
          qty: 4,
          datetime: '2026-12-17T06:45:00',
          personName: 'Trần Hoàng Nam',
          personRole: 'Trung đội trưởng TĐ1',
          note: 'Huấn luyện đội hình chữ A'
        },
        {
          id: 'PX-1001',
          type: 'out',
          inReason: '',
          itemId: 'QT-05',
          itemName: 'Súng AK báng gỗ',
          unit: 'Khẩu',
          qty: 2,
          datetime: '2026-12-17T06:30:00',
          personName: 'Lê Quốc Bảo',
          personRole: 'Trực ban Đại đội',
          note: 'Trực gác cổng chính theo ca'
        },
        {
          id: 'PN-1001',
          type: 'in',
          inReason: 'new',
          itemId: 'QT-09',
          itemName: 'Mặt nạ phòng độc',
          unit: 'Cái',
          qty: 5,
          datetime: '2026-12-16T15:20:00',
          personName: 'Đỗ Mạnh Cường',
          personRole: 'Cán bộ Hậu cần Tiểu đoàn',
          note: 'Nhập bổ sung định kỳ tháng 12'
        }
      ],
      seqIn: 1002,
      seqOut: 1003
    };

    function loadInvState() {
      try {
        const raw = localStorage.getItem(INV_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.items) && Array.isArray(parsed.logs)) {
            return parsed;
          }
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
    }

    function saveInvState() {
      try {
        localStorage.setItem(INV_STORAGE_KEY, JSON.stringify(invState));
      } catch (e) {}
    }

    let invState = loadInvState();
    let invLogFilter = 'ALL';

    function notify(msg, type = 'success') {
      if (typeof showToast === 'function') showToast(msg, type);
      else console.log(msg);
    }

    function esc(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function getNowDateTimeLocal() {
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }

    function formatInvDateTime(dtVal) {
      if (!dtVal) return '';
      const parts = dtVal.split('T');
      if (parts.length !== 2) return dtVal;
      const [y, m, d] = parts[0].split('-');
      const timePart = parts[1].length === 5 ? `${parts[1]}:00` : parts[1].slice(0, 8);
      return `${d}/${m}/${y} • ${timePart}`;
    }

    function setTxMode(mode) {
      const typeInput = document.getElementById('inv-tx-type');
      const btnOut = document.getElementById('inv-mode-out');
      const btnIn = document.getElementById('inv-mode-in');
      const reasonWrap = document.getElementById('inv-in-reason-wrap');
      const personLabel = document.getElementById('inv-person-label');
      const roleLabel = document.getElementById('inv-role-label');
      const submitBtn = document.getElementById('inv-submit-btn');

      typeInput.value = mode;
      if (mode === 'out') {
        btnOut.className = 'py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer bg-amber-500 text-slate-950 shadow-sm flex items-center justify-center gap-1.5';
        btnIn.className = 'py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer text-slate-600 hover:bg-slate-200/70 flex items-center justify-center gap-1.5';
        reasonWrap.classList.add('hidden');
        personLabel.textContent = 'Họ và tên người lấy đồ (Chịu trách nhiệm) *';
        roleLabel.textContent = 'Chức vụ / Đơn vị *';
        submitBtn.className = 'w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold transition cursor-pointer shadow-sm';
        submitBtn.innerHTML = '<i data-lucide="arrow-up-from-line" class="w-4 h-4"></i><span>Xác nhận Xuất kho</span>';
      } else {
        btnIn.className = 'py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer bg-green-700 text-white shadow-sm flex items-center justify-center gap-1.5';
        btnOut.className = 'py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer text-slate-600 hover:bg-slate-200/70 flex items-center justify-center gap-1.5';
        reasonWrap.classList.remove('hidden');
        personLabel.textContent = 'Họ và tên người bàn giao / trả đồ *';
        roleLabel.textContent = 'Chức vụ / Đơn vị bàn giao *';
        submitBtn.className = 'w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-green-700 hover:bg-green-800 text-white text-sm font-bold transition cursor-pointer shadow-sm';
        submitBtn.innerHTML = '<i data-lucide="arrow-down-to-line" class="w-4 h-4"></i><span>Xác nhận Nhập kho</span>';
      }
      updateAvailableHint();
      if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
    }

    function populateItemSelect() {
      const sel = document.getElementById('inv-item-select');
      const prev = sel.value;
      sel.innerHTML = invState.items.map(it =>
        `<option value="${it.id}">${esc(it.name)} (Tồn: ${it.stock} ${esc(it.unit)})</option>`
      ).join('');
      if (prev && invState.items.some(it => it.id === prev)) sel.value = prev;
      updateAvailableHint();
    }

    function updateAvailableHint() {
      const itemId = document.getElementById('inv-item-select').value;
      const mode = document.getElementById('inv-tx-type').value;
      const item = invState.items.find(it => it.id === itemId);
      const hint = document.getElementById('inv-available-hint');
      if (!item || !hint) return;
      if (mode === 'out') {
        hint.textContent = `Hiện có trong kho: ${item.stock} ${item.unit} • Đang xuất ngoài: ${item.issued} ${item.unit}`;
        hint.className = item.stock <= item.minStock
          ? 'text-[11px] font-semibold text-amber-700 mt-1'
          : 'text-[11px] font-semibold text-green-700 mt-1';
      } else {
        hint.textContent = `Tồn hiện tại: ${item.stock} ${item.unit} • Đang xuất ngoài: ${item.issued} ${item.unit}`;
        hint.className = 'text-[11px] font-semibold text-blue-700 mt-1';
      }
    }

    function renderKPIs() {
      const totalTypes = invState.items.length;
      const totalStock = invState.items.reduce((acc, it) => acc + it.stock, 0);
      const totalIssued = invState.items.reduce((acc, it) => acc + it.issued, 0);
      const lowCount = invState.items.filter(it => it.stock <= it.minStock).length;

      document.getElementById('inv-kpi-types').textContent = totalTypes;
      document.getElementById('inv-kpi-stock').textContent = totalStock;
      document.getElementById('inv-kpi-issued').textContent = totalIssued;
      document.getElementById('inv-kpi-low').textContent = lowCount;
    }

    function getCategoryBadge(cat) {
      if (cat === 'Vũ khí') return 'bg-red-50 text-red-700 border-red-200';
      if (cat === 'Công cụ hỗ trợ') return 'bg-amber-50 text-amber-800 border-amber-200';
      return 'bg-blue-50 text-blue-700 border-blue-200';
    }

    function renderStockTable() {
      const q = document.getElementById('inv-search-item').value.trim().toLowerCase();
      const cat = document.getElementById('inv-filter-cat').value;
      const filtered = invState.items.filter(it => {
        const matchQ = !q || it.name.toLowerCase().includes(q) || it.id.toLowerCase().includes(q);
        const matchCat = cat === 'ALL' || it.category === cat;
        return matchQ && matchCat;
      });

      const tbody = document.getElementById('inv-stock-tbody');
      if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="px-4 py-8 text-center text-slate-500">Không tìm thấy quân tư trang phù hợp.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map(it => {
        const total = it.stock + it.issued;
        let statusHtml = '<span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-100 text-green-800 border border-green-200">Đủ dùng</span>';
        if (it.stock === 0) {
          statusHtml = '<span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-100 text-red-800 border border-red-200">Hết kho</span>';
        } else if (it.stock <= it.minStock) {
          statusHtml = '<span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 border border-amber-200">Sắp hết</span>';
        }

        return `
          <tr class="hover:bg-slate-50">
            <td class="px-4 py-3">
              <p class="font-bold text-slate-900">${esc(it.name)}</p>
              <div class="flex items-center gap-1.5 mt-0.5">
                <span class="text-[10px] font-mono text-slate-400">${it.id}</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-medium border ${getCategoryBadge(it.category)}">${esc(it.category)}</span>
              </div>
            </td>
            <td class="px-3 py-3 text-center text-xs text-slate-600">${esc(it.unit)}</td>
            <td class="px-3 py-3 text-right text-slate-600 font-medium">${total}</td>
            <td class="px-3 py-3 text-right text-blue-700 font-semibold">${it.issued}</td>
            <td class="px-4 py-3 text-right font-extrabold ${it.stock === 0 ? 'text-red-700' : it.stock <= it.minStock ? 'text-amber-600' : 'text-green-700'}">${it.stock}</td>
            <td class="px-3 py-3 text-center">${statusHtml}</td>
            <td class="px-4 py-3 text-right">
              <div class="inline-flex items-center gap-1">
                <button type="button" data-quick-out="${it.id}" class="px-2 py-1 rounded text-[11px] font-semibold bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 cursor-pointer transition">Xuất</button>
                <button type="button" data-quick-in="${it.id}" class="px-2 py-1 rounded text-[11px] font-semibold bg-green-100 hover:bg-green-200 text-green-900 border border-green-300 cursor-pointer transition">Nhập</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    function renderLogsTable() {
      const q = document.getElementById('inv-log-search').value.trim().toLowerCase();
      const filtered = invState.logs.filter(log => {
        const matchType = invLogFilter === 'ALL' || log.type === invLogFilter;
        const matchQ = !q ||
          log.id.toLowerCase().includes(q) ||
          log.itemName.toLowerCase().includes(q) ||
          log.personName.toLowerCase().includes(q) ||
          log.personRole.toLowerCase().includes(q) ||
          (log.note || '').toLowerCase().includes(q);
        return matchType && matchQ;
      });

      document.getElementById('inv-log-count').textContent = `${invState.logs.length} giao dịch đã ghi nhận (hiển thị ${filtered.length})`;

      const tbody = document.getElementById('inv-logs-tbody');
      if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="px-4 py-8 text-center text-slate-500">Chưa có phiếu nhập/xuất nào phù hợp bộ lọc.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map(log => {
        const isOut = log.type === 'out';
        const badge = isOut
          ? '<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">Xuất kho</span>'
          : `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-green-100 text-green-800 border border-green-300">${log.inReason === 'return' ? 'Hoàn trả' : 'Nhập mới'}</span>`;
        const qtyStr = isOut
          ? `<span class="font-extrabold text-amber-700">-${log.qty}</span>`
          : `<span class="font-extrabold text-green-700">+${log.qty}</span>`;

        return `
          <tr class="hover:bg-slate-50">
            <td class="px-4 py-3 font-mono text-xs font-semibold text-slate-600">${esc(log.id)}</td>
            <td class="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">${formatInvDateTime(log.datetime)}</td>
            <td class="px-3 py-3 whitespace-nowrap">${badge}</td>
            <td class="px-4 py-3">
              <p class="font-semibold text-slate-900">${esc(log.itemName)}</p>
              <p class="text-xs">${qtyStr} <span class="text-slate-500">${esc(log.unit)}</span></p>
            </td>
            <td class="px-4 py-3">
              <p class="font-bold text-slate-900">${esc(log.personName)}</p>
              <p class="text-[11px] text-slate-500">${esc(log.personRole)}</p>
            </td>
            <td class="px-4 py-3 text-xs text-slate-600 max-w-[200px]">${esc(log.note || '—')}</td>
            <td class="px-4 py-3 text-right whitespace-nowrap">
              <div class="inline-flex items-center gap-2 text-xs">
                ${isOut ? `<button type="button" data-return-log="${esc(log.id)}" class="font-semibold text-green-700 hover:underline cursor-pointer">Hoàn trả</button>` : ''}
                <button type="button" data-delete-log="${esc(log.id)}" class="text-slate-400 hover:text-red-600 cursor-pointer" title="Xóa phiếu và hoàn tác tồn kho">Xóa</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    function renderInventoryAll() {
      renderKPIs();
      populateItemSelect();
      renderStockTable();
      renderLogsTable();
    }

    // Sự kiện đổi chế độ Nhập / Xuất
    document.getElementById('inv-mode-out').addEventListener('click', () => setTxMode('out'));
    document.getElementById('inv-mode-in').addEventListener('click', () => setTxMode('in'));
    document.getElementById('inv-item-select').addEventListener('change', updateAvailableHint);
    document.getElementById('btn-inv-now').addEventListener('click', () => {
      document.getElementById('inv-datetime-input').value = getNowDateTimeLocal();
    });

    // Submit lập phiếu Nhập / Xuất kho
    document.getElementById('form-inventory-tx').addEventListener('submit', e => {
      e.preventDefault();
      const type = document.getElementById('inv-tx-type').value;
      const inReason = document.getElementById('inv-in-reason').value;
      const itemId = document.getElementById('inv-item-select').value;
      const qty = parseInt(document.getElementById('inv-qty-input').value, 10);
      const datetime = document.getElementById('inv-datetime-input').value || getNowDateTimeLocal();
      const personName = document.getElementById('inv-person-name').value.trim();
      const personRole = document.getElementById('inv-person-role').value.trim();
      const note = document.getElementById('inv-note-input').value.trim();

      const item = invState.items.find(it => it.id === itemId);
      if (!item || !qty || qty <= 0) {
        notify('Vui lòng nhập số lượng hợp lệ (> 0)', 'warning');
        return;
      }
      if (!personName || !personRole) {
        notify('Bắt buộc ghi rõ Họ tên và Chức vụ người chịu trách nhiệm', 'warning');
        return;
      }

      if (type === 'out') {
        if (qty > item.stock) {
          notify(`Không đủ tồn kho! ${item.name} hiện chỉ còn ${item.stock} ${item.unit}.`, 'warning');
          return;
        }
        item.stock -= qty;
        item.issued += qty;
        const logId = `PX-${invState.seqOut++}`;
        invState.logs.unshift({
          id: logId, type: 'out', inReason: '', itemId: item.id, itemName: item.name,
          unit: item.unit, qty, datetime, personName, personRole, note
        });
        notify(`Đã xuất ${qty} ${item.unit} ${item.name} cho ${personName} (${personRole})`);
      } else {
        item.stock += qty;
        if (inReason === 'return') {
          item.issued = Math.max(0, item.issued - qty);
        }
        const logId = `PN-${invState.seqIn++}`;
        invState.logs.unshift({
          id: logId, type: 'in', inReason, itemId: item.id, itemName: item.name,
          unit: item.unit, qty, datetime, personName, personRole, note
        });
        notify(`Đã nhập kho +${qty} ${item.unit} ${item.name}`);
      }

      saveInvState();
      renderInventoryAll();

      // Làm mới nhanh form & cập nhật giờ hiện tại
      document.getElementById('inv-qty-input').value = 1;
      document.getElementById('inv-person-name').value = '';
      document.getElementById('inv-person-role').value = '';
      document.getElementById('inv-note-input').value = '';
      document.getElementById('inv-datetime-input').value = getNowDateTimeLocal();
    });

    // Tìm kiếm & lọc bảng tồn kho
    document.getElementById('inv-search-item').addEventListener('input', renderStockTable);
    document.getElementById('inv-filter-cat').addEventListener('change', renderStockTable);

    // Nút Xuất / Nhập nhanh từ từng dòng
    document.getElementById('inv-stock-tbody').addEventListener('click', e => {
      const outBtn = e.target.closest('[data-quick-out]');
      const inBtn = e.target.closest('[data-quick-in]');
      if (!outBtn && !inBtn) return;

      const id = outBtn ? outBtn.getAttribute('data-quick-out') : inBtn.getAttribute('data-quick-in');
      setTxMode(outBtn ? 'out' : 'in');
      document.getElementById('inv-item-select').value = id;
      document.getElementById('inv-datetime-input').value = getNowDateTimeLocal();
      updateAvailableHint();
      document.getElementById('form-inventory-tx').scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('inv-qty-input').focus();
    });

    // Lọc & tìm kiếm nhật ký
    document.getElementById('inv-log-search').addEventListener('input', renderLogsTable);
    invPanel.addEventListener('click', e => {
      const filterBtn = e.target.closest('.btn-inv-log-filter');
      if (!filterBtn) return;
      invLogFilter = filterBtn.getAttribute('data-log-filter');
      invPanel.querySelectorAll('.btn-inv-log-filter').forEach(b => {
        const active = b.getAttribute('data-log-filter') === invLogFilter;
        b.className = active
          ? 'btn-inv-log-filter px-2.5 py-1 rounded-md font-semibold bg-white text-slate-900 shadow-sm cursor-pointer transition'
          : 'btn-inv-log-filter px-2.5 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900 cursor-pointer transition';
      });
      renderLogsTable();
    });

    // Hoàn trả hoặc Xóa phiếu trong Nhật ký
    document.getElementById('inv-logs-tbody').addEventListener('click', e => {
      const returnBtn = e.target.closest('[data-return-log]');
      if (returnBtn) {
        const id = returnBtn.getAttribute('data-return-log');
        const log = invState.logs.find(l => l.id === id);
        if (!log) return;
        setTxMode('in');
        document.getElementById('inv-in-reason').value = 'return';
        document.getElementById('inv-item-select').value = log.itemId;
        document.getElementById('inv-qty-input').value = log.qty;
        document.getElementById('inv-datetime-input').value = getNowDateTimeLocal();
        document.getElementById('inv-person-name').value = log.personName;
        document.getElementById('inv-person-role').value = log.personRole;
        document.getElementById('inv-note-input').value = `Hoàn trả từ phiếu ${log.id}`;
        updateAvailableHint();
        document.getElementById('form-inventory-tx').scrollIntoView({ behavior: 'smooth', block: 'center' });
        notify(`Đã điền sẵn phiếu hoàn trả từ ${log.id}. Bấm "Xác nhận Nhập kho" để lưu.`, 'warning');
        return;
      }

      const delBtn = e.target.closest('[data-delete-log]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-delete-log');
        const idx = invState.logs.findIndex(l => l.id === id);
        if (idx === -1) return;
        const log = invState.logs[idx];
        const item = invState.items.find(it => it.id === log.itemId);

        if (item) {
          if (log.type === 'out') {
            item.stock += log.qty;
            item.issued = Math.max(0, item.issued - log.qty);
          } else {
            if (item.stock < log.qty) {
              notify(`Không thể hoàn tác phiếu ${log.id} vì tồn kho hiện tại nhỏ hơn ${log.qty} ${item.unit}.`, 'warning');
              return;
            }
            item.stock -= log.qty;
            if (log.inReason === 'return') item.issued += log.qty;
          }
        }
        invState.logs.splice(idx, 1);
        saveInvState();
        renderInventoryAll();
        notify(`Đã xóa phiếu ${log.id} và hoàn tác lại số lượng tồn kho`, 'warning');
      }
    });

    // Sao chép Báo cáo kiểm kê dạng văn bản
    document.getElementById('btn-inv-copy-report').addEventListener('click', () => {
      const nowStr = formatInvDateTime(getNowDateTimeLocal());
      const lines = [
        `BÁO CÁO KIỂM KÊ KHO QUÂN TƯ TRANG (${nowStr})`,
        `Đơn vị: Đại đội 1 - Tiểu đoàn 2 (Trung tâm Huấn luyện K02)`,
        `--------------------------------------------------`,
        ...invState.items.map(it =>
          `- ${it.name}: Tồn kho ${it.stock} ${it.unit} | Đang xuất ${it.issued} ${it.unit} (Tổng: ${it.stock + it.issued})`
        ),
        `--------------------------------------------------`,
        `Tổng cộng: ${invState.items.reduce((a, b) => a + b.stock, 0)} tồn kho / ${invState.items.reduce((a, b) => a + b.issued, 0)} đang xuất.`
      ];
      const text = lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => notify('Đã sao chép báo cáo kiểm kê kho!')).catch(() => notify('Không thể sao chép tự động', 'warning'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        notify('Đã sao chép báo cáo kiểm kê kho!');
      }
    });

    // Xuất CSV Tồn kho & CSV Nhật ký
    function downloadCSV(filename, content) {
      const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }

    document.getElementById('btn-inv-export-csv').addEventListener('click', () => {
      const header = 'MaTB,TenQuanTuTrang,Nhom,DonViTinh,TonKho,DangXuat,TongQuanLy\n';
      const rows = invState.items.map(it =>
        `"${it.id}","${it.name}","${it.category}","${it.unit}",${it.stock},${it.issued},${it.stock + it.issued}`
      ).join('\n');
      downloadCSV('bao_cao_ton_kho_quan_tu_trang.csv', header + rows);
      notify('Đã xuất file CSV báo cáo tồn kho');
    });

    document.getElementById('btn-inv-export-logs').addEventListener('click', () => {
      const header = 'MaPhieu,ThoiGian,LoaiNghiepVu,TenTrangBi,SoLuong,DonViTinh,NguoiChiuTrachNhiem,ChucVu,GhiChu\n';
      const rows = invState.logs.map(l => {
        const loai = l.type === 'out' ? 'Xuat kho' : (l.inReason === 'return' ? 'Nhap hoan tra' : 'Nhap moi');
        return `"${l.id}","${formatInvDateTime(l.datetime)}","${loai}","${l.itemName}",${l.qty},"${l.unit}","${l.personName.replace(/"/g, '""')}","${l.personRole.replace(/"/g, '""')}","${(l.note || '').replace(/"/g, '""')}"`;
      }).join('\n');
      downloadCSV('nhat_ky_nhap_xuat_kho_k02.csv', header + rows);
      notify('Đã xuất file CSV nhật ký nhập/xuất kho');
    });

    // Khôi phục dữ liệu mẫu kho
    document.getElementById('btn-inv-reset').addEventListener('click', () => {
      invState = JSON.parse(JSON.stringify(DEFAULT_INVENTORY));
      saveInvState();
      renderInventoryAll();
      notify('Đã khôi phục dữ liệu mẫu kho quân tư trang');
    });

    // Khởi tạo ban đầu
    document.getElementById('inv-datetime-input').value = getNowDateTimeLocal();
    setTxMode('out');
    renderInventoryAll();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  })();