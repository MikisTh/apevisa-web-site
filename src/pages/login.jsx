import React, { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState("servidor"); // servidor | publico

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui você faz o login real
    if (onLogin) onLogin({ nome: "Usuário Teste" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-slate-800">
          Acesso ao Sistema Apevisa
        </h1>

        {/* BOTÕES DE TROCA */}
        <div className="flex mb-6 bg-slate-200 rounded-lg p-1">
          <button
            onClick={() => setMode("servidor")}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-semibold transition ${
              mode === "servidor"
                ? "bg-indigo-600 text-white"
                : "text-slate-600"
            }`}
          >
            Profissional / Servidor
          </button>

          <button
            onClick={() => setMode("publico")}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-semibold transition ${
              mode === "publico" ? "bg-indigo-600 text-white" : "text-slate-600"
            }`}
          >
            Público Geral
          </button>
        </div>

        {/* FORMULÁRIO SERVIDOR */}
        {mode === "servidor" && (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Matrícula
              </label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-300 focus:outline-none"
                placeholder="Digite sua matrícula"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Senha
              </label>
              <input
                type="password"
                className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-300 focus:outline-none"
                placeholder="Digite sua senha"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Entrar
            </button>
          </form>
        )}

        {/* FORMULÁRIO PÚBLICO */}
        {mode === "publico" && (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-semibold text-slate-700">
                CPF ou CNPJ
              </label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-300 focus:outline-none"
                placeholder="Digite seu CPF ou CNPJ"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                E-mail
              </label>
              <input
                type="email"
                className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-300 focus:outline-none"
                placeholder="Digite seu e-mail"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Continuar
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
