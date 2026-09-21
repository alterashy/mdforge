"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, Home, ArrowLeft } from "lucide-react";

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
		<header className="app-header h-11 px-4 flex items-center justify-between z-20 shrink-0 border-b border-black/10 select-none no-print">
			{/* Left Menu Items */}
			<div className="flex items-center space-x-3 sm:space-x-4 md:space-x-5 text-xs">
				{/* Brand Link to Dashboard */}
				<Link
					href="/"
					className="font-semibold tracking-tight text-white flex items-center space-x-1.5 pr-1 hover:opacity-90 transition-opacity"
					title="Return to Dashboard"
				>
					<span className="bg-blue-600 text-white font-mono text-[10px] px-1.5 py-0.5 rounded font-bold shadow-xs">
						MD
					</span>
					<span className="text-[13px] hidden sm:inline">MDForge</span>
				</Link>

				{/* Dashboard Link */}
				<Link
					href="/"
					className="text-inherit hover:underline flex items-center gap-1 font-medium"
					title="Go back to Dashboard"
				>
					<Home className="w-3.5 h-3.5" />
					<span className="hidden md:inline">Dashboard</span>
				</Link>

				{/* Open Button */}
				<div>
					<button
						type="button"
						onClick={handleOpenClick}
						className="cursor-pointer bg-transparent border-0 p-0 text-inherit font-inherit hover:underline"
					>
						Open
					</button>
					<input
						ref={fileInputRef}
						type="file"
						accept=".md,.markdown,text/markdown,text/plain"
						className="hidden"
						onChange={handleFileChange}
					/>
				</div>

				{/* Copy Button */}
				<div>
					<a
						href="#"
						onClick={handleCopyClick}
						className="cursor-pointer text-inherit hover:underline"
					>
						{copied ? "Copied!" : "Copy"}
					</a>
				</div>

				{/* Export PDF Button */}
				<div>
					<a
						href="#"
						onClick={(e) => {
							e.preventDefault();
							onExportPdf();
						}}
						className="cursor-pointer text-blue-300 hover:text-white hover:underline font-semibold"
						title="Direct print to PDF with print-parity formatting"
					>
						Export PDF
					</a>
				</div>

				{/* More Export Options */}
				<div>
					<button
						type="button"
						onClick={onOpenExportModal}
						className="cursor-pointer bg-transparent border-0 p-0 text-inherit font-inherit flex items-center space-x-1 hover:underline hover:text-white"
						title="Advanced Export (HTML / Custom Margins / MD)"
					>
						<SlidersHorizontal className="w-3 h-3 inline" />
						<span>Options</span>
					</button>
				</div>

				{/* Reset Button */}
				<div>
					<a
						href="#"
						onClick={(e) => {
							e.preventDefault();
							onReset();
						}}
						className="cursor-pointer text-inherit hover:underline"
					>
						Reset
					</a>
				</div>

				{/* Sync Scroll Checkbox */}
				<div className="hidden sm:flex items-center space-x-1.5">
					<input
						type="checkbox"
						id="sync-scroll-checkbox"
						checked={syncScroll}
						onChange={(e) => onToggleSyncScroll(e.target.checked)}
						className="cursor-pointer rounded accent-blue-600"
					/>
					<label htmlFor="sync-scroll-checkbox" className="cursor-pointer">
						Sync scroll
					</label>
				</div>

				{/* Dark Mode Checkbox */}
				<div className="hidden sm:flex items-center space-x-1.5">
					<input
						type="checkbox"
						id="theme-checkbox"
						checked={isDark}
						onChange={(e) => onToggleTheme(e.target.checked)}
						className="cursor-pointer rounded accent-blue-600"
					/>
					<label htmlFor="theme-checkbox" className="cursor-pointer">
						Dark mode
					</label>
				</div>
			</div>

			{/* Right: Mobile Toggles + GitHub Link */}
			<div className="flex items-center space-x-3 text-xs">
				{/* Mobile Dark Mode Toggle */}
				<div className="flex sm:hidden items-center space-x-1">
					<input
						type="checkbox"
						id="theme-checkbox-mobile"
						checked={isDark}
						onChange={(e) => onToggleTheme(e.target.checked)}
						className="cursor-pointer rounded accent-blue-600"
					/>
					<label htmlFor="theme-checkbox-mobile" className="cursor-pointer text-[11px]">
						Dark
					</label>
				</div>

				{/* GitHub Icon */}
				<a
					href="https://github.com/alterashy/markdown-to-pdf"
					target="_blank"
					rel="noopener noreferrer"
					className="opacity-80 hover:opacity-100 transition-opacity p-1 text-white"
					title="GitHub Repository"
				>
					<svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
						<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
					</svg>
				</a>
			</div>
		</header>
	);
};
