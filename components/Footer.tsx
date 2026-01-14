import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-800 text-white p-6 text-center mt-12 shadow-inner">
      <div className="container mx-auto">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} ZenFlow. Todos os direitos reservados.
        </p>
        <p className="text-xs mt-2 opacity-80">
          Feito para promover a calma e o bem-estar.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
