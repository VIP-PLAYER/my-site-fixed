import React, { useState } from "react";
import "./Contacts3.css";

function Contacts3() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    file: null,
    comment: '',
    agree: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Здесь можно добавить отправку данных на сервер
    console.log('Отправка заявки:', formData);
    
    // Показываем уведомление об успехе
    setShowSuccess(true);
    
    // Очищаем форму
    setFormData({
      name: '',
      phone: '',
      file: null,
      comment: '',
      agree: false
    });
    
    // Сбрасываем значения полей формы
    e.target.reset();
    
    // Автоматически скрываем уведомление через 5 секунд
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };
  return (
    <div className="form-container">
      <img src="/zaivka.png" className="form-image" />
      <div className="form-section">
        <h2>ОСТАВИТЬ ЗАЯВКУ</h2>
        
        {/* Уведомление об успешной отправке */}
        {showSuccess && (
          <div className="success-message">
            <div className="success-content">
              <span className="success-icon">✅</span>
              <div className="success-text">
                <strong>Вы успешно отправили заявку!</strong>
                <p>Ожидайте, наш менеджер свяжется с вами в ближайшее время.</p>
              </div>
              <button 
                className="success-close" 
                onClick={() => setShowSuccess(false)}
                aria-label="Закрыть уведомление"
              >
                ×
              </button>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Имя*</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            placeholder="Как Вас зовут?" 
            value={formData.name}
            onChange={handleInputChange}
            required 
          />

          <label htmlFor="phone">Номер телефона*</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            placeholder="Введите ваш номер телефона" 
            value={formData.phone}
            onChange={handleInputChange}
            required 
          />

          <label htmlFor="file">Загрузите изображение изделия, ваши наработки или дизайн-проект</label>
          <input 
            type="file" 
            id="file" 
            name="file" 
            onChange={handleInputChange}
          />

          <label htmlFor="comment">Оставьте комментарий</label>
          <textarea 
            id="comment" 
            name="comment" 
            placeholder="Введите ваш комментарий"
            value={formData.comment}
            onChange={handleInputChange}
          />

          <div className="checkbox-row">
            <input 
              type="checkbox" 
              id="agree" 
              name="agree" 
              checked={formData.agree}
              onChange={handleInputChange}
              required 
            />
            <label htmlFor="agree">Согласен на обработку персональных данных</label>
          </div>

          <button type="submit">Отправить</button>
        </form>
      </div>
    </div>
  );
};

export default Contacts3;