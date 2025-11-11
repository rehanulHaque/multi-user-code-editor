import { useEffect } from "react"
import Editor from '@monaco-editor/react';
import { useApp } from "../../store";

export default function TextEditor() {
    const {setDoc, html, css, javascript, setHtml, setCss, setJavascript} = useApp()
    
    useEffect(() => {
        const timeout = setTimeout(() => {
            setDoc(
                `
                    <html>
                        <body>${html}</body>
                        <style>${css}</style>
                        <script>${javascript}</script>
                    </html>
                `
            )
        }, 250)
        return () => clearTimeout(timeout)
    }, [html, css, javascript])

    const editorOptions = {
        minimap: { enabled: false },
        wordWrap: 'on' as const,
        fontSize: 13,
        lineNumbers: 'on' as const,
        roundedSelection: true,
        tabSize: 2,
        automaticLayout: true,
    }

    return (
        <div className="w-full h-screen py-4">
            <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 h-full">
                <section className="flex flex-col h-full bg-white/5 border border-slate-700 rounded-lg shadow-sm overflow-hidden">
                    <header className="px-4 py-2 flex items-center justify-between bg-slate-800/50">
                        <div className="flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full bg-red-500" />
                            <h2 className="text-sm font-medium">HTML</h2>
                        </div>
                    </header>
                    <div className="flex-1">
                        <Editor
                            height="100%"
                            defaultLanguage="html"
                            theme="vs-dark"
                            value={html}
                            onChange={(v) => setHtml(v ?? '')}
                            options={editorOptions}
                        />
                    </div>
                </section>

                <section className="flex flex-col h-full bg-white/5 border border-slate-700 rounded-lg shadow-sm overflow-hidden">
                    <header className="px-4 py-2 flex items-center justify-between bg-slate-800/50">
                        <div className="flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full bg-amber-400" />
                            <h2 className="text-sm font-medium">CSS</h2>
                        </div>
                    </header>
                    <div className="flex-1">
                        <Editor
                            height="100%"
                            defaultLanguage="css"
                            theme="vs-dark"
                            value={css}
                            onChange={(v) => setCss(v ?? '')}
                            options={editorOptions}
                        />
                    </div>
                </section>

                <section className="flex flex-col h-full bg-white/5 border border-slate-700 rounded-lg shadow-sm overflow-hidden">
                    <header className="px-4 py-2 flex items-center justify-between bg-slate-800/50">
                        <div className="flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full bg-green-400" />
                            <h2 className="text-sm font-medium">JavaScript</h2>
                        </div>
                    </header>
                    <div className="flex-1">
                        <Editor
                            height="100%"
                            defaultLanguage="javascript"
                            theme="vs-dark"
                            value={javascript}
                            onChange={(v) => setJavascript(v ?? '')}
                            options={editorOptions}
                        />
                    </div>
                </section>
            </div>
        </div>
    )
}
