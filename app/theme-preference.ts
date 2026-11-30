"use client";

import { useSyncExternalStore } from "react";

export type ThemeMode = "light" | "dark";
export type ThemePreference = ThemeMode | "system";

const themePreferenceEvent = "portfolio-theme-preference-change";

function readThemePreference(): ThemePreference {
	if (typeof window === "undefined") return "light";
	const savedPreference = window.localStorage.getItem("portfolio-theme");
	return savedPreference === "light" || savedPreference === "dark" || savedPreference === "system"
		? savedPreference
		: "light";
}

function subscribeToThemePreference(onChange: () => void) {
	window.addEventListener("storage", onChange);
	window.addEventListener(themePreferenceEvent, onChange);
	return () => {
		window.removeEventListener("storage", onChange);
		window.removeEventListener(themePreferenceEvent, onChange);
	};
}

function readSystemTheme(): ThemeMode {
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribeToSystemTheme(onChange: () => void) {
	const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
	colorScheme.addEventListener("change", onChange);
	return () => colorScheme.removeEventListener("change", onChange);
}

export function useThemePreference() {
	const preference = useSyncExternalStore<ThemePreference>(
		subscribeToThemePreference,
		readThemePreference,
		(): ThemePreference => "light",
	);
	const systemTheme = useSyncExternalStore<ThemeMode>(
		subscribeToSystemTheme,
		readSystemTheme,
		(): ThemeMode => "light",
	);
	const theme = preference === "system" ? systemTheme : preference;

	function setPreference(nextPreference: ThemePreference) {
		window.localStorage.setItem("portfolio-theme", nextPreference);
		window.dispatchEvent(new Event(themePreferenceEvent));
	}

	return [preference, setPreference, theme] as const;
}
