// Обработчик для демонстрации работы без хуков (через FormData)
export const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log("Данные формы:", data);
    alert("Форма отправлена! Проверьте консоль.");
};
