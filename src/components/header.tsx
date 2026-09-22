"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  RiFolderOpenLine,
  RiFileCopyLine,
  RiCheckLine,
  RiFilePdfLine,
  RiEqualizerLine,
  RiRefreshLine,
  RiArrowUpDownLine,
  RiMoonLine,
  RiGithubFill,
} from "@remixicon/react";

interface HeaderProps {
	onOpenFile: (content: string) => void;
	onCopy: () => void;
	onExportPdf: () => void;
	onOpenExportModal: () => void;
	onReset: () => void;
	syncScroll: boolean;
	onToggleSyncScroll: (checked: boolean) => void;
	isDark: boolean;
	onToggleTheme: (checked: boolean) => void;
}

/** Thin pipe divider between menu groups */
const Sep = () => <span className="app-header-sep" aria-hidden>|</span>;

export const Header: React.FC<HeaderProps> = ({
	onOpenFile,
	onCopy,
	onExportPdf,
	onOpenExportModal,
	onReset,
	syncScroll,
	onToggleSyncScroll,
	isDark,
	onToggleTheme,
}) => {
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [copied, setCopied] = useState<boolean>(false);

	const handleOpenClick = () => {
		fileInputRef.current?.click();
	};

	const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		try {
			const text = await file.text();
			onOpenFile(text);
		} catch (err) {
			alert("Unable to read this file. Please try again.");
		} finally {
			if (fileInputRef.current) {
				fileInputRef.current.value = "";
			}
		}
	};

	const handleCopyClick = (e: React.MouseEvent) => {
		e.preventDefault();
		onCopy();
		setCopied(true);
		setTimeout(() => {
			setCopied(false);
		}, 1200);
	};

	return (
		<header className="app-header h-10 px-3 flex items-center justify-between z-20 shrink-0 border-b border-black/20 select-none no-print">
			{/* Left Menu Items */}
			<div className="flex items-center gap-0.5">

				{/* Brand — links back to Dashboard, no underline on hover */}
				<Link
					href="/"
					className="app-header-brand no-underline font-bold tracking-tight text-white flex items-center gap-1.5 px-2 py-1 hover:bg-white/10 rounded-sm transition-colors mr-1"
					title="Return to Dashboard"
				>
					<span className="bg-zinc-700 text-white font-mono text-[9px] px-1 py-0.5 rounded-sm font-bold border border-zinc-600 leading-none">
						MD
					</span>
					<span className="text-[12px] hidden sm:inline">MDForge</span>
				</Link>

				<Sep />

				{/* Open */}
				<button
					type="button"
					onClick={handleOpenClick}
					className="flex items-center gap-1 px-2 py-1 hover:bg-white/10 rounded-sm transition-colors cursor-pointer bg-transparent border-0 text-inherit font-inherit"
					title="Open a .md file"
				>
					<RiFolderOpenLine className="w-3.5 h-3.5 shrink-0" />
					<span className="text-[12px]">Open</span>
				</button>
				<input
					ref={fileInputRef}
					type="file"
					accept=".md,.markdown,text/markdown,text/plain"
					className="hidden"
					onChange={handleFileChange}
				/>

				{/* Copy */}
				<button
					type="button"
					onClick={handleCopyClick}
					className="flex items-center gap-1 px-2 py-1 hover:bg-white/10 rounded-sm transition-colors cursor-pointer bg-transparent border-0 text-inherit font-inherit"
					title="Copy markdown to clipboard"
				>
					{copied
						? <RiCheckLine className="w-3.5 h-3.5 shrink-0 text-green-400" />
						: <RiFileCopyLine className="w-3.5 h-3.5 shrink-0" />
					}
					<span className="text-[12px]">{copied ? "Copied!" : "Copy"}</span>
				</button>

				<Sep />

				{/* Export PDF */}
				<button
					type="button"
					onClick={(e) => { e.preventDefault(); onExportPdf(); }}
					className="flex items-center gap-1 px-2 py-1 hover:bg-white/10 rounded-sm transition-colors cursor-pointer bg-transparent border-0 font-inherit text-blue-400 hover:text-blue-300"
					title="Direct print to PDF with print-parity formatting"
				>
					<RiFilePdfLine className="w-3.5 h-3.5 shrink-0" />
					<span className="text-[12px] font-semibold">Export PDF</span>
				</button>

				{/* Options */}
				<button
					type="button"
					onClick={onOpenExportModal}
					className="flex items-center gap-1 px-2 py-1 hover:bg-white/10 rounded-sm transition-colors cursor-pointer bg-transparent border-0 text-inherit font-inherit"
					title="Advanced Export (HTML / Custom Margins / MD)"
				>
					<RiEqualizerLine className="w-3.5 h-3.5 shrink-0" />
					<span className="text-[12px]">Options</span>
				</button>

				{/* Reset */}
				<button
					type="button"
					onClick={(e) => { e.preventDefault(); onReset(); }}
					className="flex items-center gap-1 px-2 py-1 hover:bg-white/10 rounded-sm transition-colors cursor-pointer bg-transparent border-0 text-inherit font-inherit"
					title="Reset editor content"
				>
					<RiRefreshLine className="w-3.5 h-3.5 shrink-0" />
					<span className="text-[12px]">Reset</span>
				</button>

				<Sep />

				{/* Sync Scroll Checkbox */}
				<label
					htmlFor="sync-scroll-checkbox"
					className="hidden sm:flex items-center gap-1.5 px-2 py-1 hover:bg-white/10 rounded-sm transition-colors cursor-pointer"
				>
					<input
						type="checkbox"
						id="sync-scroll-checkbox"
						checked={syncScroll}
						onChange={(e) => onToggleSyncScroll(e.target.checked)}
						className="cursor-pointer accent-blue-500"
						style={{ width: 11, height: 11 }}
					/>
					<RiArrowUpDownLine className="w-3 h-3 shrink-0 opacity-70" />
					<span className="text-[12px]">Sync scroll</span>
				</label>

				{/* Dark Mode Checkbox */}
				<label
					htmlFor="theme-checkbox"
					className="hidden sm:flex items-center gap-1.5 px-2 py-1 hover:bg-white/10 rounded-sm transition-colors cursor-pointer"
				>
					<input
						type="checkbox"
						id="theme-checkbox"
						checked={isDark}
						onChange={(e) => onToggleTheme(e.target.checked)}
						className="cursor-pointer accent-blue-500"
						style={{ width: 11, height: 11 }}
					/>
					<RiMoonLine className="w-3 h-3 shrink-0 opacity-70" />
					<span className="text-[12px]">Dark mode</span>
				</label>
			</div>

			{/* Right: Mobile toggle + GitHub */}
			<div className="flex items-center gap-1 text-xs">
				{/* Mobile Dark Mode Toggle */}
				<label
					htmlFor="theme-checkbox-mobile"
					className="flex sm:hidden items-center gap-1 px-2 py-1 hover:bg-white/10 rounded-sm cursor-pointer transition-colors"
				>
					<input
						type="checkbox"
						id="theme-checkbox-mobile"
						checked={isDark}
						onChange={(e) => onToggleTheme(e.target.checked)}
						className="cursor-pointer accent-blue-500"
						style={{ width: 11, height: 11 }}
					/>
					<RiMoonLine className="w-3 h-3 opacity-70" />
					<span className="text-[11px]">Dark</span>
				</label>

				{/* GitHub Icon */}
				<a
					href="https://github.com/alterashy/markdown-to-pdf"
					target="_blank"
					rel="noopener noreferrer"
					className="p-1.5 hover:bg-white/10 rounded-sm transition-colors text-white opacity-70 hover:opacity-100"
					title="GitHub Repository"
				>
					<RiGithubFill className="w-4 h-4" />
				</a>
			</div>
		</header>
	);
};
