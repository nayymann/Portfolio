const homej = document.getElementById("homej");

homej.addEventListener("mousemove", (e) => {

    const rect = homej.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 20;
    const rotateX = ((y - centerY) / centerY) * -20;

    homej.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;});

homej.addEventListener("mouseleave", () => {
    homej.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;});
