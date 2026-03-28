"use client";
import React, { useState } from "react";
import { Observations } from "$/components/Observations";
import Link from "next/link";
import { Modal } from "$/components/Modal";

const App: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleChangeModal = (isModalOpen: boolean) =>
        setIsModalOpen(isModalOpen);

    return (
        <>
            <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
                {/* Форма наблюдений */}
                <Observations />
                <hr />

                {/* Форма для гипотез */}
                {/* <form id="hypotheses" onSubmit={handleSubmit}>
                    <h4>Hypotheses</h4>
                    <label htmlFor="linkedToObsID">linkedToObsID</label>
                    <select name="linkedToObsID" id="linkedToObsID">
                        <option value="">-- Выберите наблюдение --</option>
                    </select>
                    <br />

                    <label htmlFor="explanation">explanation</label>
                    <textarea name="explanation" id="explanation"></textarea>
                    <br />

                    <label htmlFor="solution">solution</label>
                    <textarea name="solution" id="solution"></textarea>
                    <br />

                    <label htmlFor="success-criterion">successCriterion</label>
                    <textarea
                        name="successCriterion"
                        id="success-criterion"
                    ></textarea>
                    <br />

                    <label htmlFor="environment-setup">environmentSetup</label>
                    <textarea
                        name="environmentSetup"
                        id="environment-setup"
                    ></textarea>
                    <br />

                    <label htmlFor="heuristic">heuristic</label>
                    <input type="text" name="heuristic" id="heuristic" />
                    <br />

                    <hr />
                    <h4>Conditions</h4>

                    <label htmlFor="minTestDuration">minTestDuration</label>
                    <input
                        type="number"
                        name="minTestDuration"
                        id="minTestDuration"
                        defaultValue="7"
                        placeholder="Запишите кол-во дней"
                    />
                    <br />

                    <label htmlFor="consecutiveFailsThreshold">
                        consecutiveFailsThreshold
                    </label>
                    <input
                        type="number"
                        name="consecutiveFailsThreshold"
                        id="consecutiveFailsThreshold"
                        defaultValue="2"
                    />
                    <br />

                    <label htmlFor="weeklySkipsThreshold">
                        weeklySkipsThreshold
                    </label>
                    <input
                        type="number"
                        name="weeklySkipsThreshold"
                        id="weeklySkipsThreshold"
                        defaultValue="2"
                    />
                    <br />

                    <label htmlFor="minSuccessRate">minSuccessRate (%)</label>
                    <input
                        type="number"
                        name="minSuccessRate"
                        id="minSuccessRate"
                        defaultValue="80"
                    />
                    <br />
                    <button type="submit">hypotheses</button>
                </form> */}

                <hr />

                {/* Форма для заполнения таблицы */}
                {/* <form id="practice-log" onSubmit={handleSubmit}>
                    <h4>Practice Log</h4>
                    <label htmlFor="linkedToHypoID">linkedToHypoID</label>
                    <select name="linkedToHypoID" id="linkedToHypoID">
                        <option value="">-- Выберите гипотезу --</option>
                    </select>
                    <br />

                    <label htmlFor="date">Date</label>
                    <input type="date" name="date" id="date" />
                    <br />

                    <label htmlFor="situationDetails">situationDetails</label>
                    <textarea
                        name="situationDetails"
                        id="situationDetails"
                    ></textarea>
                    <br />

                    <label htmlFor="attemptMade">attemptMade</label>
                    <input type="checkbox" name="attemptMade" id="attemptMade" />
                    <br />

                    <label htmlFor="outcome">outcome</label>
                    <select name="outcome" id="outcome">
                        <option value="">--- Выберите результат ---</option>
                        <option value="success">success</option>
                        <option value="failure">failure</option>
                    </select>
                    <br />

                    <label htmlFor="relatedNotes">relatedNotes</label>
                    <textarea name="relatedNotes" id="relatedNotes"></textarea>
                    <br />

                    <button type="submit">practice-log</button>
                </form> */}

                <hr />

                {/* Список с наблюдениями */}
                <ul id="observations-list"></ul>

                {/* Список с гипотезами */}
                <ul id="hypotheses-list"></ul>

                {/* Таблица с Логом Практики */}
                <table
                    id="practice-log-table"
                    border={1}
                    style={{
                        width: "100%",
                        textAlign: "left",
                        borderCollapse: "collapse",
                    }}
                >
                    <thead>
                        <tr>
                            <th>Log ID</th>
                            <th>Hypo ID</th>
                            <th>Date</th>
                            <th>Situation details</th>
                            <th>Attempt</th>
                            <th>Outcome</th>
                            <th>Related notes</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody id="practice-log__body">
                        {/* Данные будут здесь при динамическом рендеринге */}
                    </tbody>
                </table>
            </div>
            <Link href={"/counter"} className="bg-red-500 text-blue-500">
                Link to counter page
            </Link>
            <Modal isModalOpen={isModalOpen} setIsModalOpen={handleChangeModal}>
                <Observations />
            </Modal>
            <button
                onClick={() => setIsModalOpen((isModalOpen) => !isModalOpen)}
                className="bg-amber-600"
            >
                Open
            </button>
        </>
    );
};

export default App;
