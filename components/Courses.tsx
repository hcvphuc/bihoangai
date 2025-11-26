import React from 'react';
import { Cpu, Video, Check, ArrowUpRight } from 'lucide-react';
import { Course } from '../types';

const courses: Course[] = [
  {
    id: 'nano',
    title: 'Google Gemini Nano (Banana)',
    description: 'Khóa học chuyên sâu về việc tích hợp AI cục bộ trên thiết bị (On-device AI). Tối ưu hóa hiệu suất với Gemini Nano, xử lý dữ liệu riêng tư và xây dựng ứng dụng React Native siêu tốc.',
    icon: Cpu,
    tags: ['Edge AI', 'Mobile', 'Performance'],
    price: '2.499.000đ',
    color: 'blue'
  },
  {
    id: 'kling',
    title: 'Kling AI Video Masterclass',
    description: 'Biến ý tưởng thành video điện ảnh với Kling AI. Học cách viết prompt nâng cao, kiểm soát chuyển động camera và ứng dụng vào quy trình sản xuất media chuyên nghiệp.',
    icon: Video,
    tags: ['Generative Video', 'Creative', 'Media'],
    price: '1.899.000đ',
    color: 'orange'
  }
];

const Courses: React.FC = () => {
  return (
    <section id="courses" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-dark mb-4">Các khóa học nổi bật</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chương trình đào tạo được thiết kế bài bản, từ cơ bản đến nâng cao, tập trung vào những công nghệ AI mới nhất thị trường.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course) => (
            <div 
              key={course.id}
              className="group relative bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className={`absolute top-0 left-0 w-full h-2 bg-${course.color === 'blue' ? 'brand-blue' : 'brand-orange'}`}></div>
              
              <div className="p-8 flex-1">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    course.color === 'blue' ? 'bg-blue-100 text-brand-blue' : 'bg-orange-100 text-brand-orange'
                  }`}>
                    <course.icon size={32} strokeWidth={1.5} />
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                     course.color === 'blue' ? 'bg-blue-50 text-brand-blue' : 'bg-orange-50 text-brand-orange'
                  }`}>
                    Mới ra mắt
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-brand-dark mb-3 group-hover:text-brand-blue transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {course.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {course.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1 bg-gray-100 text-gray-600 rounded-lg">
                      #{tag}
                    </span>
                  ))}
                </div>

                <ul className="space-y-3 mb-8">
                  {['Truy cập trọn đời', 'Chứng chỉ hoàn thành', 'Support 1:1', 'Cập nhật nội dung miễn phí'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 line-through">Giá gốc: 3.500.000đ</p>
                  <p className="text-2xl font-bold text-brand-dark">{course.price}</p>
                </div>
                <button className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45 ${
                   course.color === 'blue' ? 'bg-brand-blue text-white' : 'bg-brand-orange text-white'
                }`}>
                  <ArrowUpRight size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;