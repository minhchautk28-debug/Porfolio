import { PortfolioData } from '../types/portfolio';

export const HERO_IMAGE_PATH = '/assets/aistudio/train-ai-la-gi_cd541a11.jpg';

export function createDefaultPortfolio(): PortfolioData {
  return {
    profile: {
      fullName: 'Nguyễn Ngọc Minh Châu',
      studentId: '26040251',
      university: 'Trường Đại học Ngoại ngữ - ĐHQGHN',
      className: 'VNU1001 QHF1',
      portfolioTitle: 'HÀNH TRÌNH PHÁT TRIỂN KỸ NĂNG SỐ',
      courseName: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
    },
    intro: {
      portraitSrc: '',
      portraitCaption: '',
      aboutMe:
        'Xin chào! Mình là Nguyễn Ngọc Minh Châu - MSSV 26040251, hiện đang là sinh viên của Trường Đại học Ngoại ngữ (ĐHQGHN) và thuộc lớp VNU1001 QHF1. Đây là Portfolio cá nhân của mình, được xây dựng nhằm tổng hợp những kiến thức, kỹ năng và sản phẩm học tập trong môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo.\n\nThông qua Portfolio, mình mong muốn ghi lại hành trình học tập, thể hiện sự tiến bộ của bản thân và chia sẻ những trải nghiệm trong quá trình ứng dụng công nghệ số.',
      learningGoalKnowledge:
        'Nắm vững kiến thức cơ bản về công nghệ số, cách quản lý dữ liệu, tìm kiếm và đánh giá thông tin. Hiểu được vai trò, lợi ích và những hạn chế của trí tuệ nhân tạo trong học tập và đời sống.',
      learningGoalSkills:
        'Thành thạo hơn trong việc sử dụng các công cụ số, tìm kiếm thông tin, hợp tác trực tuyến và sáng tạo nội dung. Biết cách xây dựng prompt hiệu quả và ứng dụng AI để hỗ trợ học tập, giải quyết các nhiệm vụ thực tế.',
      learningGoalAttitude:
        'Hình thành ý thức sử dụng công nghệ an toàn, có trách nhiệm và tôn trọng quyền riêng tư. Tuân thủ các nguyên tắc liêm chính học thuật, kiểm chứng thông tin và sử dụng AI một cách trung thực, có đạo đức.',
      portfolioPurpose:
        'Portfolio được xây dựng nhằm hệ thống hóa các bài tập và sản phẩm đã hoàn thành, đồng thời thể hiện những kỹ năng số đã tích lũy trong quá trình học tập. Đây cũng là nơi lưu trữ các thành quả cá nhân để thuận tiện theo dõi, đánh giá và tiếp tục phát triển trong tương lai.',
    },
    assignments: [
      {
        id: 1,
        numberLabel: 'Bài tập 1',
        title: 'Thao tác cơ bản với tệp và thư mục',
        topic:
          'Tìm hiểu và thực hành các thao tác quản lý tệp, thư mục nhằm nâng cao khả năng tổ chức và sử dụng dữ liệu trên máy tính một cách hiệu quả.',
        imageSrc: '/src/assets/images/lesson_1_computer_files_1798341690683.jpg',
        imageAlt: 'Minh họa máy tính xách tay, thiết bị ngoại vi và hệ thống thư mục tệp tin',
        objective:
          'Rèn luyện kỹ năng quản lý tệp và thư mục trên máy tính, biết cách tổ chức dữ liệu khoa học nhằm nâng cao hiệu quả lưu trữ và tìm kiếm thông tin.',
        process:
          '- Tìm hiểu các thao tác cơ bản với tệp và thư mục.\n- Thực hành tạo, đổi tên, sao chép, di chuyển và sắp xếp tệp.\n- Xây dựng cấu trúc thư mục hợp lý để quản lý dữ liệu.\n- Ghi lại kết quả thực hành bằng hình ảnh minh họa.',
        outcome:
          'Bài tập giúp mình hiểu rõ hơn về cách tổ chức và quản lý dữ liệu trên máy tính, đồng thời nâng cao khả năng sử dụng các thao tác cơ bản trong quá trình học tập.',
        lessonsLearned:
          'Mình nhận thấy việc sắp xếp tệp và thư mục khoa học giúp tiết kiệm thời gian tìm kiếm, hạn chế thất lạc dữ liệu và nâng cao hiệu quả học tập.',
        images: [],
        pdf: {
          url: '/assets/aistudio/26040251_Nguy_n_Ng_c_Minh_Ch_u_B_i_t_p_1_b5d0be5e.pdf',
          title: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 1',
          fileName: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 1.pdf',
          isBlobSession: false,
        },
        links: [],
      },
      {
        id: 2,
        numberLabel: 'Bài tập 2',
        title: 'Tìm kiếm và đánh giá thông tin học thuật',
        topic:
          'Thực hành tìm kiếm thông tin học thuật bằng các toán tử nâng cao, đồng thời đánh giá độ tin cậy và chất lượng của các nguồn thông tin.',
        imageSrc: '/src/assets/images/lesson_2_data_research_1798341691171.jpg',
        imageAlt: 'Minh họa kính lúp đánh giá tài liệu và cơ sở dữ liệu học thuật',
        objective:
          'Phát triển kỹ năng tìm kiếm thông tin học thuật, sử dụng các phương pháp tìm kiếm nâng cao và đánh giá độ tin cậy của nguồn tài liệu.',
        process:
          '- Xác định chủ đề và từ khóa tìm kiếm phù hợp.\n- Sử dụng các công cụ tìm kiếm để thu thập tài liệu học thuật.\n- Áp dụng các kỹ thuật tìm kiếm nâng cao nhằm lựa chọn thông tin liên quan.\n- Đánh giá nguồn tài liệu dựa trên tác giả, thời gian công bố, độ chính xác và mức độ phù hợp.\n- Tổng hợp kết quả tìm kiếm và lập bảng đánh giá nguồn tin.',
        outcome:
          'Thông qua bài tập, mình nâng cao khả năng tìm kiếm, chọn lọc và đánh giá thông tin, đồng thời hiểu được tầm quan trọng của việc sử dụng các nguồn tài liệu đáng tin cậy trong học tập và nghiên cứu.',
        lessonsLearned:
          'Mình hiểu rằng không phải mọi thông tin trên Internet đều chính xác. Vì vậy, việc kiểm tra nguồn gốc, đối chiếu thông tin và lựa chọn tài liệu phù hợp là rất cần thiết.',
        images: [],
        pdf: {
          url: '/assets/aistudio/26040251_Nguy_n_Ng_c_Minh_Ch_u_b_i_t_p_2_76ae0df5.pdf',
          title: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 2',
          fileName: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 2.pdf',
          isBlobSession: false,
        },
        links: [],
      },
      {
        id: 3,
        numberLabel: 'Bài tập 3',
        title: 'Viết prompt hiệu quả cho các tác vụ học tập',
        topic:
          'Tìm hiểu và vận dụng các nguyên tắc viết prompt hiệu quả để khai thác công cụ AI, hỗ trợ giải quyết những nhiệm vụ học tập cụ thể.',
        imageSrc: '/src/assets/images/lesson_3_ai_prompting_1798341692635.jpg',
        imageAlt: 'Minh họa mạng nút trí tuệ nhân tạo và các thẻ câu lệnh prompt có cấu trúc',
        objective:
          'Tìm hiểu cách xây dựng câu lệnh (prompt) rõ ràng, cụ thể để khai thác hiệu quả các công cụ trí tuệ nhân tạo trong học tập.',
        process:
          '- Tìm hiểu vai trò của prompt trong quá trình tương tác với AI.\n- Xây dựng các câu lệnh phù hợp với nhiệm vụ học tập.\n- Thử nghiệm và điều chỉnh prompt để cải thiện chất lượng phản hồi.\n- So sánh, đánh giá kết quả do AI tạo ra.\n- Tổng hợp những nguyên tắc viết prompt hiệu quả.',
        outcome:
          'Bài tập giúp mình hiểu rõ hơn về cách giao tiếp với AI, biết cách đặt câu hỏi có mục tiêu và khai thác công cụ AI để hỗ trợ quá trình học tập.',
        lessonsLearned:
          'Mình nhận thấy chất lượng phản hồi của AI phụ thuộc nhiều vào cách đặt câu hỏi. Một prompt rõ ràng, đầy đủ bối cảnh và yêu cầu cụ thể sẽ giúp AI đưa ra kết quả phù hợp hơn.',
        images: [],
        pdf: {
          url: '/assets/aistudio/26040251_Nguy_n_Ng_c_Minh_Ch_u_b_i_t_p_3_30087b1f.pdf',
          title: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 3',
          fileName: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 3.pdf',
          isBlobSession: false,
        },
        links: [],
      },
      {
        id: 4,
        numberLabel: 'Bài tập 4',
        title: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
        topic:
          'Thực hành sử dụng các công cụ hợp tác trực tuyến để quản lý công việc, chia sẻ tài liệu và phối hợp thực hiện dự án nhóm hiệu quả.',
        imageSrc: '/src/assets/images/lesson_4_digital_collab_1798341692987.jpg',
        imageAlt: 'Minh họa bảng làm việc nhóm trực tuyến, lịch trình và trao đổi số',
        objective:
          'Rèn luyện kỹ năng giao tiếp, phân công nhiệm vụ và phối hợp làm việc nhóm thông qua các công cụ trực tuyến.',
        process:
          '- Tìm hiểu và lựa chọn các công cụ hỗ trợ làm việc nhóm.\n- Sử dụng Trello để tổ chức và theo dõi nhiệm vụ.\n- Sử dụng Google Docs để cùng xây dựng, chỉnh sửa nội dung.\n- Sử dụng Google Drive để lưu trữ và chia sẻ tài liệu.\n- Trao đổi thông tin và phối hợp thực hiện công việc qua Zalo.',
        outcome:
          'Thông qua bài tập, mình hiểu rõ hơn về cách tổ chức công việc nhóm trên môi trường số, đồng thời nâng cao khả năng phối hợp, quản lý nhiệm vụ và chia sẻ thông tin.',
        lessonsLearned:
          'Mình nhận thấy việc sử dụng các công cụ hợp tác trực tuyến giúp quá trình làm việc nhóm trở nên rõ ràng, thuận tiện và dễ theo dõi hơn. Tuy nhiên, hiệu quả làm việc vẫn phụ thuộc vào tinh thần trách nhiệm và sự phối hợp của từng thành viên.',
        images: [],
        pdf: {
          url: '/assets/aistudio/26040251_Nguy_n_Ng_c_Minh_Ch_u_b_i_t_p_4_36d15500.pdf',
          title: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 4',
          fileName: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 4.pdf',
          isBlobSession: false,
        },
        links: [],
      },
      {
        id: 5,
        numberLabel: 'Bài tập 5',
        title: 'Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung',
        topic:
          'Ứng dụng các công cụ AI tạo sinh để xây dựng và hoàn thiện sản phẩm nội dung số, đồng thời phát triển khả năng sáng tạo và đánh giá kết quả.',
        imageSrc: '/src/assets/images/lesson_5_creative_ai_1798341692494.jpg',
        imageAlt: 'Minh họa khung thiết kế nội dung số, bút vẽ và bố cục sáng tạo với AI',
        objective:
          'Tìm hiểu và ứng dụng các công cụ AI tạo sinh trong quá trình xây dựng nội dung số, đồng thời phát triển khả năng sáng tạo và đánh giá chất lượng sản phẩm.',
        process:
          '- Xác định chủ đề, mục tiêu và đối tượng của sản phẩm.\n- Lựa chọn công cụ AI phù hợp với yêu cầu.\n- Xây dựng prompt để AI hỗ trợ tạo nội dung.\n- Kiểm tra và đánh giá kết quả do AI tạo ra.\n- Điều chỉnh, hoàn thiện và trình bày sản phẩm.',
        outcome:
          'Bài tập giúp mình hiểu rõ hơn về khả năng hỗ trợ sáng tạo của AI, đồng thời nhận thức được vai trò của người sử dụng trong việc kiểm tra, lựa chọn và hoàn thiện nội dung.',
        lessonsLearned:
          'Mình nhận thấy AI có thể hỗ trợ tiết kiệm thời gian và mở rộng ý tưởng sáng tạo. Tuy nhiên, người sử dụng vẫn cần đánh giá tính chính xác, sự phù hợp và chất lượng của nội dung trước khi sử dụng.',
        images: [],
        pdf: {
          url: '/assets/aistudio/26040251_Nguy_n_Ng_c_Minh_Ch_u_b_i_t_p_5_3c69b2df.pdf',
          title: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 5',
          fileName: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 5.pdf',
          isBlobSession: false,
        },
        links: [],
      },
      {
        id: 6,
        numberLabel: 'Bài tập 6',
        title: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
        topic:
          'Tìm hiểu các nguyên tắc sử dụng AI có trách nhiệm trong học tập và nghiên cứu, chú trọng bảo vệ thông tin, trích dẫn nguồn và tuân thủ liêm chính học thuật.',
        imageSrc: '/assets/aistudio/an-toan-thong-tin-mang-1762847395-1774860158076252485460_45a8d782.jpg',
        imageAlt: 'Minh họa an toàn thông tin mạng và bảo mật số trong học tập',
        objective:
          'Tìm hiểu các nguyên tắc sử dụng trí tuệ nhân tạo có trách nhiệm, nâng cao nhận thức về đạo đức, tính trung thực và liêm chính học thuật.',
        process:
          '- Tìm hiểu các chính sách và nguyên tắc sử dụng AI trong học thuật.\n- Nghiên cứu những lợi ích và rủi ro khi ứng dụng AI vào học tập.\n- Thực hành sử dụng công cụ AI tạo sinh để hỗ trợ một nhiệm vụ học tập.\n- Đánh giá kết quả và ghi nhận quá trình sử dụng AI.\n- Xây dựng infographic minh họa các nguyên tắc sử dụng AI có trách nhiệm.',
        outcome:
          'Thông qua bài tập, mình nâng cao nhận thức về việc sử dụng AI đúng mục đích, hiểu được tầm quan trọng của việc kiểm chứng thông tin, trích dẫn nguồn và minh bạch trong quá trình sử dụng công nghệ.',
        lessonsLearned:
          'Mình hiểu rằng AI nên được sử dụng như một công cụ hỗ trợ thay vì thay thế hoàn toàn tư duy cá nhân. Việc sử dụng AI có trách nhiệm đòi hỏi sự trung thực, khả năng kiểm chứng thông tin và ý thức tuân thủ các nguyên tắc liêm chính học thuật.',
        images: [],
        pdf: {
          url: '/assets/aistudio/26040251_Nguy_n_Ng_c_Minh_Ch_u_b_i_t_p_6_b6ddae0e.pdf',
          title: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 6',
          fileName: '26040251_Nguyễn Ngọc Minh Châu_Bài tập 6.pdf',
          isBlobSession: false,
        },
        links: [],
      },
    ],
    summary: {
      skillsOverview:
        'Qua quá trình thực hiện các bài tập, mình đã tích lũy thêm nhiều kiến thức và kỹ năng số hữu ích, bao gồm quản lý dữ liệu, tìm kiếm và đánh giá thông tin, sử dụng trí tuệ nhân tạo, hợp tác trực tuyến và sáng tạo nội dung số. Những kỹ năng này giúp mình chủ động hơn trong học tập và thích nghi tốt hơn với môi trường số.',
      skillItems: [
        {
          assignmentId: 1,
          label: 'Máy tính và thiết bị ngoại vi',
          topic: 'Quản lý tệp, thư mục và thao tác thiết bị cơ bản',
          completed: false,
          reflection: '',
        },
        {
          assignmentId: 2,
          label: 'Khai thác dữ liệu và thông tin',
          topic: 'Tìm kiếm, chọn lọc và kiểm chứng nguồn học thuật',
          completed: false,
          reflection: '',
        },
        {
          assignmentId: 3,
          label: 'Tổng quan về trí tuệ nhân tạo',
          topic: 'Xây dựng prompt rõ ràng cho các tác vụ học tập',
          completed: false,
          reflection: '',
        },
        {
          assignmentId: 4,
          label: 'Giao tiếp và hợp tác số',
          topic: 'Phối hợp nhóm hiệu quả trên nền tảng trực tuyến',
          completed: false,
          reflection: '',
        },
        {
          assignmentId: 5,
          label: 'Sáng tạo nội dung số',
          topic: 'Ứng dụng AI tạo sinh có kiểm soát khi xây dựng học liệu',
          completed: false,
          reflection: '',
        },
        {
          assignmentId: 6,
          label: 'An toàn và liêm chính học thuật',
          topic: 'Sử dụng AI minh bạch, tôn trọng bản quyền và đạo đức học thuật',
          completed: false,
          reflection: '',
        },
      ],
      experiences:
        'Việc trải nghiệm các công cụ AI, Trello và xây dựng Portfolio giúp mình khám phá những phương pháp học tập mới, phát triển khả năng sáng tạo và ứng dụng công nghệ vào thực tế.',
      challenges:
        'Mình gặp khó khăn khi làm quen với các công cụ mới và thiết kế Portfolio. Thông qua việc tìm hiểu, thực hành và điều chỉnh, mình dần cải thiện kỹ năng sử dụng công nghệ và giải quyết vấn đề.',
      shortTermGoals:
        'Tiếp tục rèn luyện kỹ năng sử dụng các công cụ số, ứng dụng AI hiệu quả vào học tập và nâng cao khả năng tìm kiếm, đánh giá thông tin cũng như sáng tạo nội dung.',
      longTermGoals:
        'Không ngừng phát triển năng lực số, tư duy sáng tạo và khả năng thích ứng với công nghệ mới, từ đó vận dụng kiến thức vào học tập, công việc và định hướng nghề nghiệp tương lai.',
    },
    updatedAt: null,
  };
}
