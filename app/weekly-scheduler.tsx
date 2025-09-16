"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, Upload, Trash2, Plus, Clock, Search, Save, Undo2 } from "lucide-react";

/** Haftalık ders planlayıcı (start–end destekli) */
const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
const START_HOUR = 8;
const END_HOUR = 20;
const SLOT_MIN = 30;

const COURSE_CATALOG = [
	{
	id: "PHYS101-01-LEC",
	name: "Genel Fizik I (LEC)",
	instructor: "INAN, UMRAN (PI)",
	category: "PHYS",
	schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
	},
	{
	id: "PHYS101-02-LEC",
	name: "Genel Fizik I (LEC)",
	instructor: "KOCABAS, ASKIN (PI)",
	category: "PHYS",
	schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
	},
	{
	id: "PHYS101-03-LEC",
	name: "Genel Fizik I (LEC)",
	instructor: "KABAKCIOGLU, ALKAN (PI)",
	category: "PHYS",
	schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
	},
	{
	id: "PHYS101-04-LEC",
	name: "Genel Fizik I (LEC)",
	instructor: "KIRAZ, ALPER (PI)",
	category: "PHYS",
	schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
	},
	{
	id: "PHYS101-05-LEC",
	name: "Genel Fizik I (LEC)",
	instructor: "ISKIN, MENDERES (PI)", 
	category: "PHYS",
	schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
	},
	{
	id: "PHYS101-06-LEC",
	name: "Genel Fizik I (LEC)",
	instructor: "UNKNOWN",
	category: "PHYS",
	schedule: [{ pattern: "TuTh", start: "17:30", end: "18:40" }],
	},

	// ---------- PHYS 101L — GENEL FİZİK I LAB ----------
	/* Pazartesi */
	{
	id: "PHYS101L-Mo-0830-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Mo", start: "08:30", end: "11:10" }],
	},
	{
	id: "PHYS101L-Mo-1130-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Mo", start: "11:30", end: "14:10" }],
	},
	{
	id: "PHYS101L-Mo-1430-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Mo", start: "14:30", end: "17:10" }],
	},
	/* Salı */
	{
	id: "PHYS101L-Tu-0830-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Tu", start: "08:30", end: "11:10" }],
	},

	{
	id: "PHYS101L-Tu-1130-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Tu", start: "11:30", end: "14:10" }],
	},

	{
	id: "PHYS101L-Tu-1430-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Tu", start: "14:30", end: "17:10" }],
	},
	/* Çarşamba */
	{
	id: "PHYS101L-We-0830-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "We", start: "08:30", end: "11:10" }],
	},

	{
	id: "PHYS101L-We-1130-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "We", start: "11:30", end: "14:10" }],
	},

	{
	id: "PHYS101L-We-1430-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "We", start: "14:30", end: "17:10" }],
	},
	/* Perşembe */
	{
	id: "PHYS101L-Th-0830-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Th", start: "08:30", end: "11:10" }],
	},

	{
	id: "PHYS101L-Th-1130-A",
	name: "Genel Fizik Lab I",
	instructor: "YILMAZ, NAZMI (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Th", start: "11:30", end: "14:10" }],
	},

	{
  id: "PHYS102-01-LEC",
  name: "Genel Fizik II (LEC)",
  instructor: "RAMAZANOĞLU, FETHİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
	},

	{
	id: "PHYS102-02-LEC",
	name: "Genel Fizik II (LEC)",
	instructor: "RAMAZANOĞLU, FETHİ (PI)",
	category: "PHYS",
	schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
	},

	{
	id: "PHYS102-PSA-PRB",
	name: "Genel Fizik II (Problem)",
	instructor: "YILMAZ, NAZMİ (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Fr", start: "08:30", end: "09:40" }],
	},
	// ============== PHYS 102L — GENEL FİZİK LABORATUVARI II ===============
// Pazartesi
{ id: "PHYS102L-Mo-0830-A", name: "Genel Fizik Lab II", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "Mo", start: "08:30", end: "11:10" }] },
// Salı
{ id: "PHYS102L-Tu-1130-A", name: "Genel Fizik Lab II", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "Tu", start: "11:30", end: "14:10" }] },
{ id: "PHYS102L-Tu-1430-A", name: "Genel Fizik Lab II", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "Tu", start: "14:30", end: "17:10" }] },
// Çarşamba
{ id: "PHYS102L-We-0830-A", name: "Genel Fizik Lab II", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "We", start: "08:30", end: "11:10" }] },
{ id: "PHYS102L-We-1130-A", name: "Genel Fizik Lab II", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "We", start: "11:30", end: "14:10" }] },
{ id: "PHYS102L-We-1430-A", name: "Genel Fizik Lab II", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "We", start: "14:30", end: "17:10" }] },
// Perşembe
{ id: "PHYS102L-Th-0830-A", name: "Genel Fizik Lab II", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "Th", start: "08:30", end: "11:10" }] },
{ id: "PHYS102L-Th-1130-A", name: "Genel Fizik Lab II", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "Th", start: "11:30", end: "14:10" }] },
// ============== PHYS 123 — SAĞLIK BİLİMLERİNDE KLASİK FİZİK ==============
{
  id: "PHYS123-LEC",
  name: "Sağlık Bilimlerinde Klasik Fizik (LEC)",
  instructor: "SENNAROĞLU, ALPHAN (PI)",
  category: "PHYS",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
// (Lab saatleri görselde flu; aşağıdakiler yer tutucu)
{ id: "PHYS123-LABA", name: "Sağlık Bil. Klasik Fizik (LAB)", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }] },
{ id: "PHYS123-LABB", name: "Sağlık Bil. Klasik Fizik (LAB)", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "Fr", start: "1:00", end: "11:10" }] },
{ id: "PHYS123-LABC", name: "Sağlık Bil. Klasik Fizik (LAB)", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }] },
{ id: "PHYS123-LABD", name: "Sağlık Bil. Klasik Fizik (LAB)", instructor: "YILMAZ, NAZMİ (PI)", category: "PHYS", schedule: [{ pattern: "We", start: "17:30", end: "18:40" }] },

	{
	id: "PHYS123-PSA-PRB",
	name: "Sağlık Bilimlerinde Klasik Fizik (Problem)",
	instructor: "YILMAZ, NAZMİ (PI)",
	category: "PHYS",
	schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
	},

// ============== PHYS 203 — ATOMİK VE MOLEKÜLER YAPI ==============
{
  id: "PHYS203-LEC",
  name: "Atomik ve Moleküler Yapı (LEC)",
  instructor: "DERELİ, BÜŞRA (PI)",
  category: "PHYS",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
// ============== PHYS 205 — GENEL FİZİK III ======================
{
  id: "PHYS205-01-LEC",
  name: "Genel Fizik III (LEC)",
  instructor: "KOCABAŞ, AŞKIN (PI)",
  category: "PHYS",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},

// --- LAB Sections (hepsi YILMAZ, NAZMİ) ---
{
  id: "PHYS205-LABA-LAB",
  name: "Genel Fizik III (LAB)",
  instructor: "YILMAZ, NAZMİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Tu", start: "11:30", end: "14:10" }],
},
{
  id: "PHYS205-LABB-LAB",
  name: "Genel Fizik III (LAB)",
  instructor: "YILMAZ, NAZMİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Tu", start: "14:30", end: "17:10" }],
},
{
  id: "PHYS205-LABC-LAB",
  name: "Genel Fizik III (LAB)",
  instructor: "YILMAZ, NAZMİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "We", start: "11:30", end: "14:10" }],
},
{
  id: "PHYS205-LABD-LAB",
  name: "Genel Fizik III (LAB)",
  instructor: "YILMAZ, NAZMİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "We", start: "14:30", end: "17:10" }],
},
{
  id: "PHYS205-LABE-LAB",
  name: "Genel Fizik III (LAB)",
  instructor: "YILMAZ, NAZMİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Th", start: "11:30", end: "14:10" }],
},
{
  id: "PHYS205-LABF-LAB",
  name: "Genel Fizik III (LAB)",
  instructor: "YILMAZ, NAZMİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Th", start: "14:30", end: "17:10" }],
},

// --- Problem Section ---
{
  id: "PHYS205-PSA-PRB",
  name: "Genel Fizik III (Problem)",
  instructor: "KOCABAŞ, AŞKIN (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Fr", start: "13:00", end: "14:10" }],
},
// ============== PHYS 301 — İSTATİSTİKSEL FİZİK ======================
{
  id: "PHYS301-01-LEC",
  name: "İstatistiksel Fizik (LEC)",
  instructor: "IŞKIN, MENDERES (PI)",
  category: "PHYS",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "PHYS301-PSA-PRB",
  name: "İstatistiksel Fizik (Problem)",
  instructor: "IŞKIN, MENDERES (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============== PHYS 302 — ELEKTROMANYETİZMA I ======================
{
  id: "PHYS302-01-LEC",
  name: "Elektromanyetizma I (LEC)",
  instructor: "CARENZA, LIVIO NICOLA (PI)",
  category: "PHYS",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "PHYS302-PSA-PRB",
  name: "Elektromanyetizma I (Problem)",
  instructor: "CARENZA, LIVIO NICOLA (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},

// ============== PHYS 401 — KUANTUM MEKANİĞİ I ======================
{
  id: "PHYS401-01-LEC",
  name: "Kuantum Mekaniği I (LEC)",
  instructor: "MOSTAFAZADEH, ALİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "PHYS401-PSA-PRB",
  name: "Kuantum Mekaniği I (Problem)",
  instructor: "MOSTAFAZADEH, ALİ (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},

// ============== PHYS 414 — HESAPLAMALI FİZİK ======================
{
  id: "PHYS414-01-LEC",
  name: "Hesaplamalı Fizik (LEC)",
  instructor: "RAMAZANOĞLU, FETHİ MÜBİN (PI)",
  category: "PHYS",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "PHYS414-PSA-PRB",
  name: "Hesaplamalı Fizik (Problem)",
  instructor: "RAMAZANOĞLU, FETHİ MÜBİN (PI)",
  category: "PHYS",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},
// ============== MATH 101 — SONLU MATEMATİK ======================
{
  id: "MATH101-01-LEC",
  name: "Sonlu Matematik (LEC)",
  instructor: "ÇAĞLAR, MİNE (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "MATH101-02-LEC",
  name: "Sonlu Matematik (LEC)",
  instructor: "ÇAĞLAR, MİNE (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "MATH101-03-LEC",
  name: "Sonlu Matematik (LEC)",
  instructor: "KALANTAROVA, JAMILA (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "MATH101-04-LEC",
  name: "Sonlu Matematik (LEC)",
  instructor: "KALANTAROVA, JAMILA (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "MATH101-05-LEC",
  name: "Sonlu Matematik (LEC)",
  instructor: "KALANTAROVA, JAMILA (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "MATH101-06-LEC",
  name: "Sonlu Matematik (LEC)",
  instructor: "KOÇAR, MUTLU (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "MATH101-PSA-PRB",
  name: "Sonlu Matematik (Problem)",
  instructor: "KOÇAR, MUTLU (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:10" }],
},
// ============== MATH 102 — İŞLETME İÇİN KALKÜLÜS ======================
{
  id: "MATH102-01-LEC",
  name: "İşletme için Kalkülüs (LEC)",
  instructor: "KEBECİ, AHMET BERKAY (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "MATH102-02-LEC",
  name: "İşletme için Kalkülüs (LEC)",
  instructor: "KEBECİ, AHMET BERKAY (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "MATH102-03-LEC",
  name: "İşletme için Kalkülüs (LEC)",
  instructor: "KEBECİ, AHMET BERKAY (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "MATH102-PSA-PRB",
  name: "İşletme için Kalkülüs (Problem)",
  instructor: "KEBECİ, AHMET BERKAY (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},

// ============== MATH 103 — KURAMSAL MATEMATİĞE GİRİŞ ======================
{
  id: "MATH103-01-LEC",
  name: "Kuramsal Matematiğe Giriş (LEC)",
  instructor: "ÖZBAĞCI, BURAK (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "MATH103-PSA-PRB",
  name: "Kuramsal Matematiğe Giriş (Problem)",
  instructor: "ÖZBAĞCI, BURAK (PI)",
  category: "MATH",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},
// ============== MATH 106 — KALKÜLÜS I ======================
{
  id: "MATH106-01-LEC",
  name: "Kalkülüs I (LEC)",
  instructor: "KALANTAROV, VARGA (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "MATH106-02-LEC",
  name: "Kalkülüs I (LEC)",
  instructor: "KALANTAROV, VARGA (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "MATH106-03-LEC",
  name: "Kalkülüs I (LEC)",
  instructor: "DEMİRHAN, ARDA HÜSEYİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "MATH106-04-LEC",
  name: "Kalkülüs I (LEC)",
  instructor: "DEMİRHAN, ARDA HÜSEYİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "MATH106-05-LEC",
  name: "Kalkülüs I (LEC)",
  instructor: "KOÇAR, MUTLU (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "MATH106-06-LEC",
  name: "Kalkülüs I (LEC)",
  instructor: "KOÇAR, MUTLU (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "MATH106-07-LEC",
  name: "Kalkülüs I (LEC)",
  instructor: "KOÇAR, MUTLU (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "MATH106-PSA-PRB",
  name: "Kalkülüs I (Problem)",
  instructor: "DEMİRHAN, ARDA HÜSEYİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "13:00", end: "14:10" }],
},
{
  id: "MATH106-PSB-PRB",
  name: "Kalkülüs I (Problem)",
  instructor: "DEMİRHAN, ARDA HÜSEYİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "17:30", end: "18:40" }],
},
// ============== MATH 107 — DOĞRUSAL CEBİRE GİRİŞ ======================
{
  id: "MATH107-01-LEC",
  name: "Doğrusal Cebire Giriş (LEC)",
  instructor: "ÜNVER, SİNAN (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "MATH107-02-LEC",
  name: "Doğrusal Cebire Giriş (LEC)",
  instructor: "ÜNVER, SİNAN (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "MATH107-03-LEC",
  name: "Doğrusal Cebire Giriş (LEC)",
  instructor: "ÜNVER, SİNAN (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "MATH107-04-LEC",
  name: "Doğrusal Cebire Giriş (LEC)",
  instructor: "DEMİRHAN, ARDA HÜSEYİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "MATH107-PSA-PRB",
  name: "Doğrusal Cebire Giriş (Problem)",
  instructor: "DEMİRHAN, ARDA HÜSEYİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},

// ============== MATH 201 — İSTATİSTİK ======================
{
  id: "MATH201-01-LEC",
  name: "İstatistik (LEC)",
  instructor: "YENİGÜN, CEMAL DENİZ (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "MATH201-02-LEC",
  name: "İstatistik (LEC)",
  instructor: "YENİGÜN, CEMAL DENİZ (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "MATH201-03-LEC",
  name: "İstatistik (LEC)",
  instructor: "YENİGÜN, CEMAL DENİZ (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "MATH201-04-LEC",
  name: "İstatistik (LEC)",
  instructor: "KEBECİ, AHMET BERKAY (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "MATH201-PSA-PRB",
  name: "İstatistik (Problem)",
  instructor: "KEBECİ, AHMET BERKAY (PI)",
  category: "MATH",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},
{
  id: "MATH201-PSB-PRB",
  name: "İstatistik (Problem)",
  instructor: "KEBECİ, AHMET BERKAY (PI)",
  category: "MATH",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},
// ============== MATH 202 — SOSYAL BİLİMLER İÇİN İSTATİSTİK ======================
{
  id: "MATH202-01-LEC",
  name: "Sosyal Bilimler için İstatistik (LEC)",
  instructor: "ÖZBAĞCI, BURAK (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "MATH202-PSA-PRB",
  name: "Sosyal Bilimler için İstatistik (Problem)",
  instructor: "ÖZBAĞCI, BURAK (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:10" }],
},

// ============== MATH 203 — ÇOK DEĞİŞKENLİ KALKÜLÜS ======================
{
  id: "MATH203-01-LEC",
  name: "Çok Değişkenli Kalkülüs (LEC)",
  instructor: "VAROL GÜNEŞ, UMUT (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "MATH203-02-LEC",
  name: "Çok Değişkenli Kalkülüs (LEC)",
  instructor: "VAROL GÜNEŞ, UMUT (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "MATH203-03-LEC",
  name: "Çok Değişkenli Kalkülüs (LEC)",
  instructor: "ARSLAN, SEFA FEZA (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "MATH203-PSA-PRB",
  name: "Çok Değişkenli Kalkülüs (Problem)",
  instructor: "ARSLAN, SEFA FEZA (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "14:30", end: "15:40" }],
},

// ============== MATH 204 — DİFERANSİYEL DENKLEMLER ======================
{
  id: "MATH204-01-LEC",
  name: "Diferansiyel Denklemler (LEC)",
  instructor: "MENGİ, EMRE (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "MATH204-02-LEC",
  name: "Diferansiyel Denklemler (LEC)",
  instructor: "ARSLAN, SEFA FEZA (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "MATH204-03-LEC",
  name: "Diferansiyel Denklemler (LEC)",
  instructor: "ARSLAN, SEFA FEZA (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "MATH204-04-LEC",
  name: "Diferansiyel Denklemler (LEC)",
  instructor: "ARSLAN, SEFA FEZA (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "MATH204-PSA-PRB",
  name: "Diferansiyel Denklemler (Problem)",
  instructor: "ARSLAN, SEFA FEZA (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "08:30", end: "09:40" }],
},
{
  id: "MATH204-PSB-PRB",
  name: "Diferansiyel Denklemler (Problem)",
  instructor: "ARSLAN, SEFA FEZA (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "16:00", end: "17:10" }],
},
// ============== MATH 205 — SOYUT CEBİR I ======================
{
  id: "MATH205-01-LEC",
  name: "Soyut Cebir I (LEC)",
  instructor: "EJDER, ÖZLEM (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "MATH205-PSA-PRB",
  name: "Soyut Cebir I (Problem)",
  instructor: "EJDER, ÖZLEM (PI)",
  category: "MATH",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============== MATH 211 — İSTATİSTİK (FEN BÖLÜMLERİ İÇİN) ======================
{
  id: "MATH211-01-LEC",
  name: "İstatistik (Fen Bölümleri için) (LEC)",
  instructor: "İNAN, GÜL (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "MATH211-PSA-PRB",
  name: "İstatistik (Fen Bölümleri için) (Problem)",
  instructor: "İNAN, GÜL (PI)",
  category: "MATH",
  schedule: [{ pattern: "We", start: "17:30", end: "18:40" }],
},

// ============== MATH 301 — GERÇEL ANALİZ I ======================
{
  id: "MATH301-01-LEC",
  name: "Gerçel Analiz I (LEC)",
  instructor: "İNCİ, HASAN (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "MATH301-PSA-PRB",
  name: "Gerçel Analiz I (Problem)",
  instructor: "İNCİ, HASAN (PI)",
  category: "MATH",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},

// ============== MATH 320 — DOĞRUSAL CEBİR ======================
{
  id: "MATH320-01-LEC",
  name: "Doğrusal Cebir (LEC)",
  instructor: "MOSTAFAZADEH, ALİ (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "MATH320-PSA-PRB",
  name: "Doğrusal Cebir (Problem)",
  instructor: "MOSTAFAZADEH, ALİ (PI)",
  category: "MATH",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},
// ============== MATH 404 — ÇİZGE KURAMI ======================
{
  id: "MATH404-01-LEC",
  name: "Çizge Kuramı (LEC)",
  instructor: "KÜÇÜKÇİFÇİ, SELDA (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "MATH404-PSA-PRB",
  name: "Çizge Kuramı (Problem)",
  instructor: "KÜÇÜKÇİFÇİ, SELDA (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:10" }],
},

// ============== MATH 410 — SAYILAR KURAMI ======================
{
  id: "MATH410-01-LEC",
  name: "Sayılar Kuramı (LEC)",
  instructor: "DEMİRHAN, ARDA HÜSEYİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "MATH410-PSA-PRB",
  name: "Sayılar Kuramı (Problem)",
  instructor: "DEMİRHAN, ARDA HÜSEYİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============== MATH 452 — ANALİZDEN SEÇİLMİŞ KONULAR ======================
{
  id: "MATH452-01-LEC",
  name: "Analizden Seçilmiş Konular (LEC)",
  instructor: "ASLAN, SELİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "MATH452-PSA-PRB",
  name: "Analizden Seçilmiş Konular (Problem)",
  instructor: "ASLAN, SELİN (PI)",
  category: "MATH",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},

// ============== MATH 521 — CEBİR I ======================
{
  id: "MATH521-01-LEC",
  name: "Cebir I (LEC)",
  instructor: "EJDER, ÖZLEM (PI)",
  category: "MATH",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "MATH521-PSA-PRB",
  name: "Cebir I (Problem)",
  instructor: "EJDER, ÖZLEM (PI)",
  category: "MATH",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},
// ============== COMP 100 — BİLGİSAYAR BİLİMLERİNE VE PROGRAMLAMAYA GİRİŞ ======================
{
  id: "COMP100-01-LEC",
  name: "Bilgisayar Bilimlerine ve Programlamaya Giriş (LEC)",
  instructor: "RAO, SAJIT (PI), YABACI, MELTEM (ADM)",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "COMP100-02-LEC",
  name: "Bilgisayar Bilimlerine ve Programlamaya Giriş (LEC)",
  instructor: "RAO, SAJIT (PI), YABACI, MELTEM (ADM)",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "COMP100-03-LEC",
  name: "Bilgisayar Bilimlerine ve Programlamaya Giriş (LEC)",
  instructor: "RAO, SAJIT (PI), YABACI, MELTEM (ADM)",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "COMP100-LABA-LAB",
  name: "Bilgisayar Bilimlerine ve Programlamaya Giriş (LAB)",
  instructor: "RAO, SAJIT (PI)",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "08:00", end: "09:40" }],
},
{
  id: "COMP100-LABB-LAB",
  name: "Bilgisayar Bilimlerine ve Programlamaya Giriş (LAB)",
  instructor: "RAO, SAJIT (PI)",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:40" }],
},

// ============== COMP 106 — BİLGİSAYAR BİLİMLERİ VE MÜHENDİSLİĞİ İÇİN AYRIK MATEMATİK ======================
{
  id: "COMP106-01-LEC",
  name: "Bilgisayar Bilimleri ve Mühendisliği için Ayrık Matematik (LEC)",
  instructor: "YABACI, MELTEM (ADM), YEMEZ, YÜCEL (PI)",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "COMP106-PSA-PRB",
  name: "Bilgisayar Bilimleri ve Mühendisliği için Ayrık Matematik (Problem)",
  instructor: "YEMEZ, YÜCEL (PI)",
  category: "COMP",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},
{
  id: "COMP106-PSB-PRB",
  name: "Bilgisayar Bilimleri ve Mühendisliği için Ayrık Matematik (Problem)",
  instructor: "YEMEZ, YÜCEL (PI)",
  category: "COMP",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},
// ============== COMP 125 — PYTHON İLE PROGRAMLAMA ======================
{
  id: "COMP125-01-LEC",
  name: "Python ile Programlama (LEC)",
  instructor: "SAYAR, MEHMET",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "COMP125-02-LEC",
  name: "Python ile Programlama (LEC)",
  instructor: "SAYAR, MEHMET",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "COMP125-03-LEC",
  name: "Python ile Programlama (LEC)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "COMP125-04-LEC",
  name: "Python ile Programlama (LEC)",
  instructor: "TURKAN, YASEMİN",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "COMP125-LABA-LAB",
  name: "Python ile Programlama (LAB)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},
{
  id: "COMP125-LABB-LAB",
  name: "Python ile Programlama (LAB)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},
{
  id: "COMP125-LABC-LAB",
  name: "Python ile Programlama (LAB)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},
{
  id: "COMP125-LABD-LAB",
  name: "Python ile Programlama (LAB)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "17:30", end: "18:40" }],
},
{
  id: "COMP125-LABE-LAB",
  name: "Python ile Programlama (LAB)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "16:00", end: "17:10" }],
},
{
  id: "COMP125-LABF-LAB",
  name: "Python ile Programlama (LAB)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "08:30", end: "09:40" }],
},
{
  id: "COMP125-LABG-LAB",
  name: "Python ile Programlama (LAB)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "14:30", end: "15:40" }],
},
{
  id: "COMP125-LABH-LAB",
  name: "Python ile Programlama (LAB)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "We", start: "17:30", end: "18:40" }],
},
// ============== COMP 132 — İLERİ PROGRAMLAMA ======================
{
  id: "COMP132-01-LEC",
  name: "İleri Programlama (LEC)",
  instructor: "ÖZKASAP, ÖZNUR",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "COMP132-02-LEC",
  name: "İleri Programlama (LEC)",
  instructor: "AYRAL, HAKAN",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "COMP132-LABA-LAB",
  name: "İleri Programlama (LAB)",
  instructor: "ÖZKASAP, ÖZNUR",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:50" }],
},
{
  id: "COMP132-LABB-LAB",
  name: "İleri Programlama (LAB)",
  instructor: "ÖZKASAP, ÖZNUR",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:50" }],
},

// ============== COMP 201 — BİLGİSAYAR SİSTEMLERİ VE PROGRAMLAMA ======================
{
  id: "COMP201-01-LEC",
  name: "Bilgisayar Sistemleri ve Programlama (LEC)",
  instructor: "ERDEM, AYKUT",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "COMP201-LABA-LAB",
  name: "Bilgisayar Sistemleri ve Programlama (LAB)",
  instructor: "ERDEM, AYKUT",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "14:00", end: "15:40" }],
},
{
  id: "COMP201-LABB-LAB",
  name: "Bilgisayar Sistemleri ve Programlama (LAB)",
  instructor: "ERDEM, AYKUT",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:40" }],
},
// ============== COMP 202 — VERİ YAPILARI VE ALGORİTMALAR ======================
{
  id: "COMP202-01-LEC",
  name: "Veri Yapıları ve Algoritmalar (LEC)",
  instructor: "KÜPÇÜ, ALPTEKİN",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============== COMP 301 — PROGRAMLAMA DİLLERİ VE TEMEL KAVRAMLAR ======================
{
  id: "COMP301-01-LEC",
  name: "Programlama Dilleri ve Temel Kavramlar (LEC)",
  instructor: "SEZGİN, TEVFİK METİN",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "COMP301-LABA-LAB",
  name: "Programlama Dilleri ve Temel Kavramlar (LAB)",
  instructor: "SEZGİN, TEVFİK METİN",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:40" }],
},
{
  id: "COMP301-LABB-LAB",
  name: "Programlama Dilleri ve Temel Kavramlar (LAB)",
  instructor: "SEZGİN, TEVFİK METİN",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "12:00", end: "13:40" }],
},

// ============== COMP 302 — YAZILIM MÜHENDİSLİĞİ ======================
{
  id: "COMP302-01-LEC",
  name: "Yazılım Mühendisliği (LEC)",
  instructor: "ŞAHİN, GÖZDE GÜL",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},

// ============== COMP 304 — İŞLETİM SİSTEMLERİ ======================
{
  id: "COMP304-01-LEC",
  name: "İşletim Sistemleri (LEC)",
  instructor: "AYRAL, HAKAN",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "COMP304-PSA-PRB",
  name: "İşletim Sistemleri (PRB)",
  instructor: "AYRAL, HAKAN",
  category: "COMP",
  schedule: [{ pattern: "Fr", start: "17:30", end: "18:40" }],
},
// ============== COMP 305 — ALGORİTMALAR & KARMAŞIKLIK ======================
{
  id: "COMP305-01-LEC",
  name: "Algoritmalar & Karmaşıklık (LEC)",
  instructor: "RAO, SAJIT",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},

// ============== COMP 306 — VERİTABANI YÖNETİM SİSTEMLERİ ======================
{
  id: "COMP306-01-LEC",
  name: "Veritabanı Yönetim Sistemleri (LEC)",
  instructor: "GÜRSOY, MEHMET EMRE",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "COMP306-PSA-PRB",
  name: "Veritabanı Yönetim Sistemleri (PRB)",
  instructor: "GÜRSOY, MEHMET EMRE",
  category: "COMP",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},
{
  id: "COMP306-PSB-PRB",
  name: "Veritabanı Yönetim Sistemleri (PRB)",
  instructor: "GÜRSOY, MEHMET EMRE",
  category: "COMP",
  schedule: [{ pattern: "We", start: "17:30", end: "18:40" }],
},

// ============== COMP 317 — GÖMÜLÜ SİSTEMLER ======================
{
  id: "COMP317-01-LEC",
  name: "Gömülü Sistemler (LEC)",
  instructor: "ERZİN, ENGİN",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "COMP317-LABA-LAB",
  name: "Gömülü Sistemler (LAB)",
  instructor: "ERZİN, ENGİN",
  category: "COMP",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============== COMP 319A — MOBİL CİHAZ PROGRAMLAMA (ANDROID) ======================
{
  id: "COMP319A-01-LEC",
  name: "Mobil Cihaz Programlama - Android (LEC)",
  instructor: "AYRAL, HAKAN",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============== COMP 341 — YAPAY ZEKA'YA GİRİŞ ======================
{
  id: "COMP341-01-LEC",
  name: "Yapay Zekaya Giriş (LEC)",
  instructor: "AKGÜN, BARIŞ",
  category: "COMP",
  schedule: [{ pattern: "Mo", start: "14:30", end: "15:40" }],
},
// ============== COMP 350 — BİLGİSAYAR MÜHENDİSLİĞİNDEN SEÇİLMİŞ KONULAR ======================
{
  id: "COMP350-01-LEC",
  name: "Bilgisayar Mühendisliğinden Seçilmiş Konular (LEC)",
  instructor: "AYRAL, HAKAN",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============== COMP 411 — DERİN ÖĞRENMELİ BİLGİSAYARLA GÖRME ======================
{
  id: "COMP411-01-LEC",
  name: "Derin Öğrenmeli Bilgisayarla Görme (LEC)",
  instructor: "YEMEZ, YÜCEL",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============== COMP 416 — BİLGİSAYAR AĞLARI ======================
{
  id: "COMP416-01-LEC",
  name: "Bilgisayar Ağları (LEC)",
  instructor: "ÖZKASAP, ÖZNUR",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============== COMP 429 — PARALEL PROGRAMLAMA ======================
{
  id: "COMP429-01-LEC",
  name: "Paralel Programlama (LEC)",
  instructor: "UNAT, DİDEM",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============== COMP 430 — VERİ GİZLİLİĞİ VE GÜVENLİĞİ ======================
{
  id: "COMP430-01-LEC",
  name: "Veri Gizliliği ve Güvenliği (LEC)",
  instructor: "GÜRSOY, MEHMET EMRE",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============== COMP 441 — MAKİNE ÖĞRENİMİ ======================
{
  id: "COMP441-01-LEC",
  name: "Makine Öğrenimi (LEC)",
  instructor: "ERDEM, AYKUT",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "COMP441-PSA-PRB",
  name: "Makine Öğrenimi (PRB)",
  instructor: "ERDEM, AYKUT",
  category: "COMP",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},
// ============== COMP 443 — ÇAĞDAŞ KRİPTOLOJİ ======================
{
  id: "COMP443-01-LEC",
  name: "Çağdaş Kriptoloji (LEC)",
  instructor: "KÜÇPÇÜ, ALPTEKİN",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},

// ============== COMP 448 — MEDİKAL GÖRÜNTÜ ANALİZİ ======================
{
  id: "COMP448-01-LEC",
  name: "Medikal Görüntü Analizi (LEC)",
  instructor: "GÜNDÜZ DEMİR, ÇİĞDEM",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},

// ============== COMP 450 — BİLGİSAYAR MÜHENDİSLİĞİNDEN SEÇİLMİŞ KONULAR ======================
{
  id: "COMP450-01-LEC",
  name: "Bilgisayar Mühendisliğinden Seçilmiş Konular (LEC)",
  instructor: "GÜNEY, FATMA",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},

// ============== COMP 491 — BİLGİSAYAR MÜHENDİSLİĞİNDE TASARIM I ======================
{
  id: "COMP491-01-LEC",
  name: "Bilgisayar Mühendisliğinde Tasarım I (LEC)",
  instructor: "SEZGİN, TEVFİK METİN",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},

// ============== COMP 511 — DERİN ÖĞRENMELİ BİLGİSAYARLA GÖRME ======================
{
  id: "COMP511-01-LEC",
  name: "Derin Öğrenmeli Bilgisayarla Görme (LEC)",
  instructor: "YEMEZ, YÜCEL",
  category: "COMP",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============== COMP 529 — PARALEL PROGRAMLAMA ======================
{
  id: "COMP529-01-LEC",
  name: "Paralel Programlama (LEC)",
  instructor: "UNAT, DİDEM",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============== COMP 530 — VERİ GİZLİLİĞİ VE GÜVENLİĞİ ======================
{
  id: "COMP530-01-LEC",
  name: "Veri Gizliliği ve Güvenliği (LEC)",
  instructor: "GÜRSOY, MEHMET EMRE",
  category: "COMP",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
// ============== ELEC 100 — ELEKTRİK VE ELEKTRONİK MÜHENDİSLİĞİNE GİRİŞ ======================
{
  id: "ELEC100-01-LEC",
  name: "Elektrik ve Elektronik Mühendisliğine Giriş (LEC)",
  instructor: "KUŞCU, MURAT",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "ELEC100-LABA",
  name: "Elektrik ve Elektronik Mühendisliğine Giriş (LABA)",
  instructor: "KUŞCU, MURAT",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},
{
  id: "ELEC100-LABB",
  name: "Elektrik ve Elektronik Mühendisliğine Giriş (LABB)",
  instructor: "KUŞCU, MURAT",
  category: "ELEC",
  schedule: [{ pattern: "We", start: "17:30", end: "18:40" }],
},

// ============== ELEC 201 — İŞARETLER VE SİSTEMLER ======================
{
  id: "ELEC201-01-LEC",
  name: "İşaretler ve Sistemler (LEC)",
  instructor: "DEMİR, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "ELEC201-02-LEC",
  name: "İşaretler ve Sistemler (LEC)",
  instructor: "ERDOĞAN, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "ELEC201-PSA",
  name: "İşaretler ve Sistemler (PRB)",
  instructor: "DEMİR, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "08:30", end: "09:40" }],
},

// ============== ELEC 202 — DEVRELER ======================
{
  id: "ELEC202-01-LEC",
  name: "Devreler (LEC)",
  instructor: "NİZAMOĞLU, SEDAT",
  category: "ELEC",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ELEC202-LABA",
  name: "Devreler (LABA)",
  instructor: "NİZAMOĞLU, SEDAT",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "11:30", end: "14:10" }],
},
{
  id: "ELEC202-LABB",
  name: "Devreler (LABB)",
  instructor: "NİZAMOĞLU, SEDAT",
  category: "ELEC",
  schedule: [{ pattern: "Tu", start: "14:30", end: "17:10" }],
},
{
  id: "ELEC202-PSA",
  name: "Devreler (PRB)",
  instructor: "NİZAMOĞLU, SEDAT",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "14:30", end: "15:40" }],
},
// ============== ELEC 205 — SAYISAL SİSTEM TASARIMI ======================
{
  id: "ELEC205-01-LEC",
  name: "Sayısal Sistem Tasarımı (LEC)",
  instructor: "ONBAŞLI, MEHMET CENGİZ",
  category: "ELEC",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ELEC205-02-LEC",
  name: "Sayısal Sistem Tasarımı (LEC)",
  instructor: "ONBAŞLI, MEHMET CENGİZ",
  category: "ELEC",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ELEC205-PSA",
  name: "Sayısal Sistem Tasarımı (PRB)",
  instructor: "ONBAŞLI, MEHMET CENGİZ",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:10" }],
},

// ============== ELEC 206 — ELEKTROMANYETİZMA ======================
{
  id: "ELEC206-01-LEC",
  name: "Elektromanyetizma (LEC)",
  instructor: "TEĞİN, UĞUR",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "ELEC206-PSA",
  name: "Elektromanyetizma (PRB)",
  instructor: "TEĞİN, UĞUR",
  category: "ELEC",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},

// ============== ELEC 230 — MÜHENDİSLER İÇİN PROGRAMLAMA ======================
{
  id: "ELEC230-01-LEC",
  name: "Mühendisler İçin Programlama (LEC)",
  instructor: "DOĞAN, ZAFER",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "ELEC230-LABA",
  name: "Mühendisler İçin Programlama (LABA)",
  instructor: "DOĞAN, ZAFER",
  category: "ELEC",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},
// ============== ELEC 301 — SİSTEMLER, KONTROL VE HABERLEŞME ======================
{
  id: "ELEC301-01-LEC",
  name: "Sistemler, Kontrol ve Haberleşme (LEC)",
  instructor: "ERDOĞAN, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "ELEC301-PSA",
  name: "Sistemler, Kontrol ve Haberleşme (PRB)",
  instructor: "ERDOĞAN, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "16:00", end: "17:10" }],
},

// ============== ELEC 310 — MİKROELEKTRONİK DEVRELER VE AYGITLAR ======================
{
  id: "ELEC310-01-LEC",
  name: "Mikroelektronik Devreler ve Aygıtlar (LEC)",
  instructor: "KİRAZ, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "ELEC310-LABA",
  name: "Mikroelektronik Devreler ve Aygıtlar (LABA)",
  instructor: "KİRAZ, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "We", start: "17:30", end: "19:20" }],
},
{
  id: "ELEC310-LABB",
  name: "Mikroelektronik Devreler ve Aygıtlar (LABB)",
  instructor: "KİRAZ, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "Th", start: "17:30", end: "19:20" }],
},
{
  id: "ELEC310-PSA",
  name: "Mikroelektronik Devreler ve Aygıtlar (PRB)",
  instructor: "KİRAZ, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============== ELEC 317 — GÖMÜLÜ SİSTEMLER ======================
{
  id: "ELEC317-01-LEC",
  name: "Gömülü Sistemler (LEC)",
  instructor: "ERZİN, ENGİN",
  category: "ELEC",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "ELEC317-LABA",
  name: "Gömülü Sistemler (LABA)",
  instructor: "ERZİN, ENGİN",
  category: "ELEC",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============== ELEC 402 — RASTGELE SÜREÇLER ======================
{
  id: "ELEC402-01-LEC",
  name: "Rastgele Süreçler (LEC)",
  instructor: "ERZİN, ENGİN",
  category: "ELEC",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ELEC402-PSA",
  name: "Rastgele Süreçler (PRB)",
  instructor: "ERZİN, ENGİN",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "13:00", end: "14:10" }],
},
// ============== ELEC 414 — KABLOSUZ HABERLEŞME ======================
{
  id: "ELEC414-01-LEC",
  name: "Kablosuz Haberleşme (LEC)",
  instructor: "AKAN, ÖZGÜR BARIŞ",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "10:00", end: "12:40" }],
},

// ============== ELEC 416 — BİLGİSAYAR AĞLARI ======================
{
  id: "ELEC416-01-LEC",
  name: "Bilgisayar Ağları (LEC)",
  instructor: "ÖZKASAP, ÖZNUR",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============== ELEC 418 — NUMERİK MODELLEME ve SİMÜLASYON ======================
{
  id: "ELEC418-01-LEC",
  name: "Numerik Modelleme ve Simülasyon (LEC)",
  instructor: "DEMİR, ALPER",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},

// ============== ELEC 421 — FOTONİK VE LASERLER ======================
{
  id: "ELEC421-01-LEC",
  name: "Fotonik ve Laserler (LEC)",
  instructor: "SENNAROĞLU, ALPHAN",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ELEC421-PSA",
  name: "Fotonik ve Laserler (PRB)",
  instructor: "SENNAROĞLU, ALPHAN",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},

// ============== ELEC 447 — BİYOMEDİKAL SİNYAL İŞLEME ======================
{
  id: "ELEC447-01-LEC",
  name: "Biyomedikal Sinyal İşleme (LEC)",
  instructor: "SEMİZ, BEREN",
  category: "ELEC",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============== ELEC 491 — ELEKTRİK MÜHENDİSLİĞİNDE TASARIM I ======================
{
  id: "ELEC491-01-LEC",
  name: "Elektrik Mühendisliğinde Tasarım I (LEC)",
  instructor: "TEĞİN, UĞUR",
  category: "ELEC",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============== ELEC 501 — RASTGELE SÜREÇLER ======================
{
  id: "ELEC501-01-LEC",
  name: "Rastgele Süreçler (LEC)",
  instructor: "ERZİN, ENGİN",
  category: "ELEC",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ELEC501-PSA",
  name: "Rastgele Süreçler (PRB)",
  instructor: "ERZİN, ENGİN",
  category: "ELEC",
  schedule: [{ pattern: "Fr", start: "13:00", end: "14:10" }],
},

{
  id: "TURK100-01-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KOÇAK, DİLEK",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "TURK100-02-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KOÇAK, DİLEK",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "TURK100-03-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KOÇAK, DİLEK",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "TURK100-04-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KOÇAK, DİLEK",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "TURK100-05-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KOÇAK, DİLEK",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "TURK100-06-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "ŞİRİN GÖKSEL, SİMLA",
  category: "TURK",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "TURK100-07-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "ŞİRİN GÖKSEL, SİMLA",
  category: "TURK",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "TURK100-08-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "ŞİRİN GÖKSEL, SİMLA",
  category: "TURK",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "TURK100-09-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "ŞİRİN GÖKSEL, SİMLA",
  category: "TURK",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "TURK100-10-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "ŞİRİN GÖKSEL, SİMLA",
  category: "TURK",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "TURK100-11-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KAYA, ÖZCAN",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "TURK100-12-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KAYA, ÖZCAN",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "TURK100-13-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KAYA, ÖZCAN",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "TURK100-14-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KAYA, ÖZCAN",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "TURK100-15-LEC",
  name: "Türkçe: Anlatı ve Yazı (LEC)",
  instructor: "KAYA, ÖZCAN",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "TURK201-01-LEC",
  name: "Temel Türkçe I (LEC)",
  instructor: "ERENSAYIN, ENSAR",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "TURK201-02-LEC",
  name: "Temel Türkçe I (LEC)",
  instructor: "ERENSAYIN, ENSAR",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "TURK201-03-LEC",
  name: "Temel Türkçe I (LEC)",
  instructor: "ERENSAYIN, ENSAR",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "TURK201-04-LEC",
  name: "Temel Türkçe I (LEC)",
  instructor: "POLATTAĞ, HABİBE",
  category: "TURK",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "TURK202-01-LEC",
  name: "Temel Türkçe II (LEC)",
  instructor: "POLATTAĞ, HABİBE",
  category: "TURK",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "TURK204-01-LEC",
  name: "Temel Türkçe IV (LEC)",
  instructor: "ERENSAYIN, ENSAR",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "TURK300-01-LEC",
  name: "Osmanlı Türkçesine Giriş (LEC)",
  instructor: "ÖZKAN, OSMAN",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "TURK301-01-LEC",
  name: "Orta Türkçe I (LEC)",
  instructor: "ERENSAYIN, ENSAR",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "TURK403-01-LEC",
  name: "İleri Türkçe (LEC)",
  instructor: "KAYA, ÖZCAN",
  category: "TURK",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

{
  id: "ACWR101-01-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "YILDIRIM, DİLAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-02-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "YILDIRIM, DİLAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-03-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "YILDIRIM, DİLAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ACWR101-04-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "YILDIRIM, DİLAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-05-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "YILDIRIM, DİLAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR101-06-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "BROWN, DEREK",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-07-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "BROWN, DEREK",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-08-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "BROWN, DEREK",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "ACWR101-09-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "BROWN, DEREK",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-10-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÜNEKAN, MELİS",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-11-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÜNEKAN, MELİS",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-12-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÜNEKAN, MELİS",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR101-13-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÜNEKAN, MELİS",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-14-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÜNEKAN, MELİS",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR101-15-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÜRER, EMRE ÇETİN",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-16-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÜRER, EMRE ÇETİN",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-17-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "O'REGAN, DAVID",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-18-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "O'REGAN, DAVID",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "ACWR101-19-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "O'REGAN, DAVID",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-20-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "O'REGAN, DAVID",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR101-21-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "IŞIK, GÜLAY",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-22-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "IŞIK, GÜLAY",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR101-23-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "IŞIK, GÜLAY",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-24-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "IŞIK, GÜLAY",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR101-25-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "IŞIK, GÜLAY",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ACWR101-26-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÖZE, GÜLFER",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-27-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÖZE, GÜLFER",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-28-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÖZE, GÜLFER",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR101-29-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "GÖZE, GÜLFER",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-30-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "DUNKLEY, EDWARD",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-31-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "DUNKLEY, EDWARD",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-32-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UĞUR, NESLİHAN GÜLER",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-33-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UĞUR, NESLİHAN GÜLER",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR101-34-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UĞUR, NESLİHAN GÜLER",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ACWR101-35-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UĞUR, NESLİHAN GÜLER",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-36-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UĞUR, NESLİHAN GÜLER",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR101-37-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "OSMANOĞLU, KAMURAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-38-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "OSMANOĞLU, KAMURAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-39-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UYAN BROWN, DENİZ",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR101-40-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "CASQUERELLI, JOHN",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-41-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "CASQUERELLI, JOHN",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR101-42-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UYAN BROWN, DENİZ",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-43-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UYAN BROWN, DENİZ",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-44-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UYAN BROWN, DENİZ",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR101-45-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "HOLLAND, STEVEN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-46-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "HOLLAND, STEVEN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR101-47-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "UYAN BROWN, DENİZ",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ACWR101-48-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "ARAS, SERKAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR101-49-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "ARAS, SERKAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR101-50-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "ARAS, SERKAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR101-51-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "ARAS, SERKAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR101-52-LEC",
  name: "Temel Akademik Yazı Teknikleri (LEC)",
  instructor: "ARAS, SERKAN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
// ============ ACWR103 – İşletme için Yazma Becerileri ============
{
  id: "ACWR103-01-LEC",
  name: "İşletme için Yazma Becerileri (LEC)",
  instructor: "HOLLAND, STEVEN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR103-02-LEC",
  name: "İşletme için Yazma Becerileri (LEC)",
  instructor: "HOLLAND, STEVEN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR103-03-LEC",
  name: "İşletme için Yazma Becerileri (LEC)",
  instructor: "HOLLAND, STEVEN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR103-04-LEC",
  name: "İşletme için Yazma Becerileri (LEC)",
  instructor: "CASQUERELLI, JOHN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR103-05-LEC",
  name: "İşletme için Yazma Becerileri (LEC)",
  instructor: "CASQUERELLI, JOHN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR103-06-LEC",
  name: "İşletme için Yazma Becerileri (LEC)",
  instructor: "CASQUERELLI, JOHN",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============ ACWR104 – Sosyal Bilimler için Yazma Becerileri ============
{
  id: "ACWR104-01-LEC",
  name: "Sosyal Bilimler için Yazma Becerileri (LEC)",
  instructor: "GİRTLİ, MEHMET ZEKİ",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "ACWR104-02-LEC",
  name: "Sosyal Bilimler için Yazma Becerileri (LEC)",
  instructor: "GİRTLİ, MEHMET ZEKİ",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR104-03-LEC",
  name: "Sosyal Bilimler için Yazma Becerileri (LEC)",
  instructor: "GİRTLİ, MEHMET ZEKİ",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR104-04-LEC",
  name: "Sosyal Bilimler için Yazma Becerileri (LEC)",
  instructor: "GÜRER, EMRE ÇETİN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR104-05-LEC",
  name: "Sosyal Bilimler için Yazma Becerileri (LEC)",
  instructor: "GÜRER, EMRE ÇETİN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR104-06-LEC",
  name: "Sosyal Bilimler için Yazma Becerileri (LEC)",
  instructor: "GÜRER, EMRE ÇETİN",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
// ============ ACWR105 – İnsani Bilimler için Yazma Becerileri ============
{
  id: "ACWR105-01-LEC",
  name: "İnsani Bilimler için Yazma Becerileri (LEC)",
  instructor: "GİRTLİ, MEHMET ZEKİ",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR105-02-LEC",
  name: "İnsani Bilimler için Yazma Becerileri (LEC)",
  instructor: "GİRTLİ, MEHMET ZEKİ",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============ ACWR106 – Bilim ve Teknoloji Alanında Yazma Becerileri ============
{
  id: "ACWR106-01-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "ÇELİKYAY, UMUR",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "ACWR106-02-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "ÇELİKYAY, UMUR",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR106-03-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "ÇELİKYAY, UMUR",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR106-04-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "ÇELİKYAY, UMUR",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR106-05-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "ÇELİKYAY, UMUR",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "ACWR106-06-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "EKİNCİ, MEHMET",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ACWR106-07-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "EKİNCİ, MEHMET",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR106-08-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "EKİNCİ, MEHMET",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ACWR106-09-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "EKİNCİ, MEHMET",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "ACWR106-10-LEC",
  name: "Bilim ve Teknoloji Alanında Yazma Becerileri (LEC)",
  instructor: "EKİNCİ, MEHMET",
  category: "ACWR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},

// ============ ACWR107 – Hukukta Yazışma Teknikleri ============
{
  id: "ACWR107-01-LEC",
  name: "Hukukta Yazışma Teknikleri (LEC)",
  instructor: "DUNKLEY, EDWARD",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "ACWR107-02-LEC",
  name: "Hukukta Yazışma Teknikleri (LEC)",
  instructor: "DUNKLEY, EDWARD",
  category: "ACWR",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
// ============ SOSC101 – Kent ve Toplum ============
{
  id: "SOSC101-01-LEC",
  name: "Kent ve Toplum (LEC)",
  instructor: "ARSLAN, SERNAZ",
  category: "SOSC",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============ SOSC105 – Göç ve Küreselleşme ============
{
  id: "SOSC105-01-LEC",
  name: "Göç ve Küreselleşme (LEC)",
  instructor: "DEMİRYONTAR, BİRCE",
  category: "SOSC",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},

// ============ SOSC110 – Devlet ve Toplum ============
{
  id: "SOSC110-01-LEC",
  name: "Devlet ve Toplum (LEC)",
  instructor: "NACAR, CAN",
  category: "SOSC",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============ SOSC112 – Müzik ve Toplum ============
{
  id: "SOSC112-01-LEC",
  name: "Müzik ve Toplum (LEC)",
  instructor: "AVCI, MUSTAFA",
  category: "SOSC",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},

// ============ SOSC114 – Sivil Toplum ve Demokrasi ============
{
  id: "SOSC114-01-LEC",
  name: "Sivil Toplum ve Demokrasi (LEC)",
  instructor: "ALNIAÇIK BİRELMA, AYŞE",
  category: "SOSC",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},

// ============ SOSC118 – Küreselleşme ve Yankıları ============
{
  id: "SOSC118-01-LEC",
  name: "Küreselleşme ve Yankıları (LEC)",
  instructor: "BEYLUNİOĞLU ATLI, ANNA MARIA",
  category: "SOSC",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},

// ============ SOSC130 – Yiyecek, Siyaset ve Toplum ============
{
  id: "SOSC130-01-LEC",
  name: "Yiyecek, Siyaset ve Toplum (LEC)",
  instructor: "BEYLUNİOĞLU ATLI, ANNA MARIA",
  category: "SOSC",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},

// ============ SOSC140 – Küresel Dünyada Spor ve Toplum ============
{
  id: "SOSC140-01-LEC",
  name: "Küresel Dünyada Spor ve Toplum (LEC)",
  instructor: "ATLI, ALTAY",
  category: "SOSC",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
// ============ ECON100 – Ekonominin İlkeleri ============
{
  id: "ECON100-01-LEC",
  name: "Ekonominin İlkeleri (LEC)",
  instructor: "USMAN, MURAT",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ECON100-02-LEC",
  name: "Ekonominin İlkeleri (LEC)",
  instructor: "USMAN, MURAT",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "ECON100-03-LEC",
  name: "Ekonominin İlkeleri (LEC)",
  instructor: "USMAN, MURAT",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},

// ============ ECON101 – Mikroekonomiye Giriş ============
{
  id: "ECON101-01-LEC",
  name: "Mikroekonomiye Giriş (LEC)",
  instructor: "YILMAZ, ÖZGÜR",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "ECON101-02-LEC",
  name: "Mikroekonomiye Giriş (LEC)",
  instructor: "YILMAZ, ÖZGÜR",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "ECON101-03-LEC",
  name: "Mikroekonomiye Giriş (LEC)",
  instructor: "YILMAZ, ÖZGÜR",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},

// ============ ECON102 – Makroekonomiye Giriş ============
{
  id: "ECON102-01-LEC",
  name: "Makroekonomiye Giriş (LEC)",
  instructor: "DEMİRALP, SELVA",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "ECON102-02-LEC",
  name: "Makroekonomiye Giriş (LEC)",
  instructor: "DEMİRALP, SELVA",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============ ECON201 – Mikroekonomi ============
{
  id: "ECON201-01-LEC",
  name: "Mikroekonomi (LEC)",
  instructor: "KAMRANZADEH, ALI",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "ECON201-02-LEC",
  name: "Mikroekonomi (LEC)",
  instructor: "KAMRANZADEH, ALI",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "ECON201-PSA-PRB",
  name: "Mikroekonomi (PRB)",
  instructor: "KAMRANZADEH, ALI",
  category: "ECON",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},
{
  id: "ECON201-PSB-PRB",
  name: "Mikroekonomi (PRB)",
  instructor: "KAMRANZADEH, ALI",
  category: "ECON",
  schedule: [{ pattern: "Fr", start: "13:00", end: "14:10" }],
},
// ============ ECON202 – Makroekonomi ============
{
  id: "ECON202-01-LEC",
  name: "Makroekonomi (LEC)",
  instructor: "YEŞİLTAŞ, SEVCAN",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ECON202-02-LEC",
  name: "Makroekonomi (LEC)",
  instructor: "YEŞİLTAŞ, SEVCAN",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "ECON202-PSA-PRB",
  name: "Makroekonomi (PRB)",
  instructor: "YEŞİLTAŞ, SEVCAN",
  category: "ECON",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},
{
  id: "ECON202-PSB-PRB",
  name: "Makroekonomi (PRB)",
  instructor: "YEŞİLTAŞ, SEVCAN",
  category: "ECON",
  schedule: [{ pattern: "Fr", start: "14:30", end: "15:40" }],
},

// ============ ECON311 – Ekonometriye Giriş ============
{
  id: "ECON311-01-LEC",
  name: "Ekonometriye Giriş (LEC)",
  instructor: "DEMİRCİ, MURAT",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "ECON311-02-LEC",
  name: "Ekonometriye Giriş (LEC)",
  instructor: "DEMİRCİ, MURAT",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "ECON311-PSA-PRB",
  name: "Ekonometriye Giriş (PRB)",
  instructor: "DEMİRCİ, MURAT",
  category: "ECON",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},
{
  id: "ECON311-PSB-PRB",
  name: "Ekonometriye Giriş (PRB)",
  instructor: "DEMİRCİ, MURAT",
  category: "ECON",
  schedule: [{ pattern: "Fr", start: "17:30", end: "18:40" }],
},

// ============ ECON320 – İşgücü Ekonomisi ============
{
  id: "ECON320-01-LEC",
  name: "İşgücü Ekonomisi (LEC)",
  instructor: "KIRDAR, MURAT GÜRAY",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},

// ============ ECON321 – Uluslararası Ticaret ============
{
  id: "ECON321-01-LEC",
  name: "Uluslararası Ticaret (LEC)",
  instructor: "YILMAZ, ALPER",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "ECON321-02-LEC",
  name: "Uluslararası Ticaret (LEC)",
  instructor: "YILMAZ, ALPER",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============ ECON322 – Uluslararası Finans ============
{
  id: "ECON322-01-LEC",
  name: "Uluslararası Finans (LEC)",
  instructor: "YILMAZ, KAMİL",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
// ============ ECON325 – Davranışsal & Deneysel Ekonomi ============
{
  id: "ECON325-01-LEC",
  name: "Davranışsal & Deneysel Ekonomi (LEC)",
  instructor: "ERTAÇ, SEDA",
  category: "ECON",
  schedule: [{ pattern: "Fr", start: "08:30", end: "11:10" }],
},

// ============ ECON350 – Ekonomiden Seçilmiş Konular ============
{
  id: "ECON350-01-LEC",
  name: "Ekonomiden Seçilmiş Konular (LEC)",
  instructor: "YILMAZ, ALPER",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},

// ============ ECON360 – Para ve Bankacılık ============
{
  id: "ECON360-01-LEC",
  name: "Para ve Bankacılık (LEC)",
  instructor: "DEMİRALP, SELVA",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},

// ============ ECON425 – Çevre & Doğal Kaynaklar Ekonomisi ============
{
  id: "ECON425-01-LEC",
  name: "Çevre & Doğal Kaynaklar Ekonomisi (LEC)",
  instructor: "YILMAZ, ALPER",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},

// ============ ECON440 – Bankacılık ve Düzenleme ============
{
  id: "ECON440-01-LEC",
  name: "Bankacılık ve Düzenleme (LEC)",
  instructor: "YORULMAZER, TANJU",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "ECON440-02-LEC",
  name: "Bankacılık ve Düzenleme (LEC)",
  instructor: "YORULMAZER, TANJU",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},

// ============ ECON451 – Ekonomiden Seçilmiş Konular ============
{
  id: "ECON451-01-LEC",
  name: "Ekonomiden Seçilmiş Konular (LEC)",
  instructor: "KABA, MUSTAFA",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},

// ============ ECON481 – Türkiye Ekonomisi ============
{
  id: "ECON481-01-LEC",
  name: "Türkiye Ekonomisi (LEC)",
  instructor: "YILMAZ, KAMİL",
  category: "ECON",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============ ECON499 – Ekonomide Bütünleştirici Çalışmalar ============
{
  id: "ECON499-01-LEC",
  name: "Ekonomide Bütünleştirici Çalışmalar (LEC)",
  instructor: "EKİNCİ, EMRE; SARPCA, SİNAN; YORULMAZER, TANJU",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "ECON499-02-LEC",
  name: "Ekonomide Bütünleştirici Çalışmalar (LEC)",
  instructor: "EKİNCİ, EMRE; SARPCA, SİNAN; YORULMAZER, TANJU",
  category: "ECON",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
// ============ MBGE101 – Genel Biyoloji I ============
{
  id: "MBGE101-01-LEC",
  name: "Genel Biyoloji I (LEC)",
  instructor: "KOCA ÇAYDAŞI, AYŞE",
  category: "MBGE",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============ MBGE200 – Biyolojiye Giriş ============
{
  id: "MBGE200-01-LEC",
  name: "Biyolojiye Giriş (LEC)",
  instructor: "BARIŞ, İBRAHİM",
  category: "MBGE",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "MBGE200-02-LEC",
  name: "Biyolojiye Giriş (LEC)",
  instructor: "BARIŞ, İBRAHİM",
  category: "MBGE",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============ MBGE205 – Genetik I ============
{
  id: "MBGE205-01-LEC",
  name: "Genetik I (LEC)",
  instructor: "SAĞLAM, İSMAİL KUDRET",
  category: "MBGE",
  schedule: [{ pattern: "Tu", start: "10:00", end: "11:10" }],
},

// ============ MBGE205L – Genel Genetik Laboratuvarı ============
{
  id: "MBGE205L-LABA-LAB",
  name: "Genel Genetik Laboratuvarı (LAB)",
  instructor: "ERGİN, BİLLUR ÇELEBİ",
  category: "MBGE",
  schedule: [{ pattern: "Tu", start: "11:30", end: "14:10" }],
},
{
  id: "MBGE205L-LABB-LAB",
  name: "Genel Genetik Laboratuvarı (LAB)",
  instructor: "ERGİN, BİLLUR ÇELEBİ",
  category: "MBGE",
  schedule: [{ pattern: "Th", start: "11:30", end: "14:10" }],
},
{
  id: "MBGE205L-LABC-LAB",
  name: "Genel Genetik Laboratuvarı (LAB)",
  instructor: "ERGİN, BİLLUR ÇELEBİ",
  category: "MBGE",
  schedule: [{ pattern: "Fr", start: "11:30", end: "14:10" }],
},

// ============ MBGE216 – Mikrobiyoloji ============
{
  id: "MBGE216-01-LEC",
  name: "Mikrobiyoloji (LEC)",
  instructor: "ÖZTAŞ, ONUR",
  category: "MBGE",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============ MBGE300 – Biyokimya I ============
{
  id: "MBGE300-01-LEC",
  name: "Biyokimya I (LEC)",
  instructor: "DEMİRCİ, HASAN",
  category: "MBGE",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},

// ============ MBGE304 – Hücresel ve Moleküler Biyoloji ============
{
  id: "MBGE304-01-LEC",
  name: "Hücresel ve Moleküler Biyoloji (LEC)",
  instructor: "KARALAR, ELİF NUR FIRAT",
  category: "MBGE",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
// ============ MBGE304L – Hücre Biyolojisi Laboratuvarı ============
{
  id: "MBGE304L-LABA-LAB",
  name: "Hücre Biyolojisi Laboratuvarı (LAB)",
  instructor: "SÜRME, SALİHA",
  category: "MBGE",
  schedule: [{ pattern: "Mo", start: "14:30", end: "17:10" }],
},
{
  id: "MBGE304L-LABB-LAB",
  name: "Hücre Biyolojisi Laboratuvarı (LAB)",
  instructor: "SÜRME, SALİHA",
  category: "MBGE",
  schedule: [{ pattern: "We", start: "11:30", end: "14:10" }],
},
{
  id: "MBGE304L-LABC-LAB",
  name: "Hücre Biyolojisi Laboratuvarı (LAB)",
  instructor: "SÜRME, SALİHA",
  category: "MBGE",
  schedule: [{ pattern: "We", start: "14:30", end: "17:10" }],
},

// ============ MBGE408 – Proteomiks ve Protein Kimyası ============
{
  id: "MBGE408-01-LEC",
  name: "Proteomiks ve Protein Kimyası (LEC)",
  instructor: "ÖZLÜ, NURHAN",
  category: "MBGE",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},

// ============ MBGE419 – Hücre Döngüsü ============
{
  id: "MBGE419-01-LEC",
  name: "Hücre Döngüsü (LEC)",
  instructor: "KOCA ÇAYDAŞI, AYŞE",
  category: "MBGE",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},

// ============ MBGE432 – Kök Hücre Biyolojisi ============
{
  id: "MBGE432-01-LEC",
  name: "Kök Hücre Biyolojisi (LEC)",
  instructor: "ÖNDER, TAMER",
  category: "MBGE",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},

// ============ MBGE445 – Hücre Metabolizmasının Moleküler Düzenlenmesi ============
{
  id: "MBGE445-01-LEC",
  name: "Hücre Metabolizmasının Moleküler Düzenlenmesi (LEC)",
  instructor: "KIR, SERKAN",
  category: "MBGE",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============ MBGE454 – Moleküler Biyoloji ve Genetiğin Seçilmiş Konuları ============
{
  id: "MBGE454-01-LEC",
  name: "Moleküler Biyoloji ve Genetiğin Seçilmiş Konuları (LEC)",
  instructor: "YILDIRIM, EDA",
  category: "MBGE",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
// ============ CHEM101 – Genel Kimya I ============
{
  id: "CHEM101-01-LEC",
  name: "Genel Kimya I (LEC)",
  instructor: "AYDEMİR, UMUT",
  category: "CHEM",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "CHEM101-PSA-PRB",
  name: "Genel Kimya I (PRB)",
  instructor: "AYDEMİR, UMUT",
  category: "CHEM",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},

// ============ CHEM101L – Genel Kimya I Laboratuvarı ============
{
  id: "CHEM101L-LABA-LAB",
  name: "Genel Kimya I Laboratuvarı (LAB)",
  instructor: "UTKU KONCA, YELİZ",
  category: "CHEM",
  schedule: [{ pattern: "Mo", start: "08:30", end: "11:10" }],
},
{
  id: "CHEM101L-LABB-LAB",
  name: "Genel Kimya I Laboratuvarı (LAB)",
  instructor: "UTKU KONCA, YELİZ",
  category: "CHEM",
  schedule: [{ pattern: "Mo", start: "11:30", end: "14:10" }],
},
{
  id: "CHEM101L-LABC-LAB",
  name: "Genel Kimya I Laboratuvarı (LAB)",
  instructor: "UTKU KONCA, YELİZ",
  category: "CHEM",
  schedule: [{ pattern: "We", start: "08:30", end: "11:10" }],
},
{
  id: "CHEM101L-LABD-LAB",
  name: "Genel Kimya I Laboratuvarı (LAB)",
  instructor: "UTKU KONCA, YELİZ",
  category: "CHEM",
  schedule: [{ pattern: "We", start: "11:30", end: "14:10" }],
},
{
  id: "CHEM101L-LABE-LAB",
  name: "Genel Kimya I Laboratuvarı (LAB)",
  instructor: "UTKU KONCA, YELİZ",
  category: "CHEM",
  schedule: [{ pattern: "Fr", start: "08:30", end: "11:10" }],
},

// ============ CHEM103 – Genel Kimya ============
{
  id: "CHEM103-01-LEC",
  name: "Genel Kimya (LEC)",
  instructor: "DERELİ, BÜŞRA",
  category: "CHEM",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "CHEM103-PSA-PRB",
  name: "Genel Kimya (PRB)",
  instructor: "DERELİ, BÜŞRA",
  category: "CHEM",
  schedule: [{ pattern: "Fr", start: "14:30", end: "15:40" }],
},

// ============ CHEM103L – Genel Kimya Laboratuvarı ============
{
  id: "CHEM103L-LABA-LAB",
  name: "Genel Kimya Laboratuvarı (LAB)",
  instructor: "ÇAĞDAŞ, FATMA MELİS",
  category: "CHEM",
  schedule: [{ pattern: "Tu", start: "08:30", end: "11:10" }],
},
{
  id: "CHEM103L-LABB-LAB",
  name: "Genel Kimya Laboratuvarı (LAB)",
  instructor: "ÇAĞDAŞ, FATMA MELİS",
  category: "CHEM",
  schedule: [{ pattern: "TBA", start: "00:00", end: "00:00" }],
},
{
  id: "CHEM103L-LABC-LAB",
  name: "Genel Kimya Laboratuvarı (LAB)",
  instructor: "ÇAĞDAŞ, FATMA MELİS",
  category: "CHEM",
  schedule: [{ pattern: "Th", start: "08:30", end: "11:10" }],
},
{
  id: "CHEM103L-LABD-LAB",
  name: "Genel Kimya Laboratuvarı (LAB)",
  instructor: "ÇAĞDAŞ, FATMA MELİS",
  category: "CHEM",
  schedule: [{ pattern: "Th", start: "11:30", end: "14:10" }],
},
{
  id: "CHEM103L-LABE-LAB",
  name: "Genel Kimya Laboratuvarı (LAB)",
  instructor: "ÇAĞDAŞ, FATMA MELİS",
  category: "CHEM",
  schedule: [{ pattern: "Fr", start: "11:30", end: "14:10" }],
},
// ============ CHEM104 – Mühendislik İçin Kimya ============
{
  id: "CHEM104-01-LEC",
  name: "Mühendislik İçin Kimya (LEC)",
  instructor: "ÇAĞDAŞ, FATMA MELİS",
  category: "CHEM",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "CHEM104-02-LEC",
  name: "Mühendislik İçin Kimya (LEC)",
  instructor: "TATAR GÜNER, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "CHEM104-PSA-PRB",
  name: "Mühendislik İçin Kimya (PRB)",
  instructor: "ÇAĞDAŞ, FATMA MELİS",
  category: "CHEM",
  schedule: [{ pattern: "We", start: "17:30", end: "18:40" }],
},
{
  id: "CHEM104-PSB-PRB",
  name: "Mühendislik İçin Kimya (PRB)",
  instructor: "TATAR GÜNER, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============ CHEM201 – Analitik Kimya ============
{
  id: "CHEM201-01-LEC",
  name: "Analitik Kimya (LEC)",
  instructor: "AYDOĞAN GÖKTÜRK, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "CHEM201-PSA-PRB",
  name: "Analitik Kimya (PRB)",
  instructor: "AYDOĞAN GÖKTÜRK, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},

// ============ CHEM201L – Analitik Kimya Laboratuvarı ============
{
  id: "CHEM201L-LABA-LAB",
  name: "Analitik Kimya Laboratuvarı (LAB)",
  instructor: "TATAR GÜNER, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "TBA", start: "00:00", end: "00:00" }],
},

// ============ CHEM206 – Organik Kimya ============
{
  id: "CHEM206-01-LEC",
  name: "Organik Kimya (LEC)",
  instructor: "KÖLEMEN, SAFACAN",
  category: "CHEM",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "CHEM206-PSA-PRB",
  name: "Organik Kimya (PRB)",
  instructor: "KÖLEMEN, SAFACAN",
  category: "CHEM",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},

// ============ CHEM206L – Organic Chemistry Laboratuvarı ============
{
  id: "CHEM206L-LABA-LAB",
  name: "Organic Chemistry Laboratuvarı (LAB)",
  instructor: "GENÇOĞLU, TURKAN",
  category: "CHEM",
  schedule: [{ pattern: "Fr", start: "11:30", end: "14:10" }],
},
// ============ CHEM216 – Organik Kimya ============
{
  id: "CHEM216-01-LEC",
  name: "Organik Kimya (LEC)",
  instructor: "Staff",
  category: "CHEM",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "CHEM216-LABA-LAB",
  name: "Organik Kimya Laboratuvarı (LAB)",
  instructor: "GENÇOĞLU, TÜRKAN",
  category: "CHEM",
  schedule: [{ pattern: "Tu", start: "08:30", end: "11:10" }],
},
{
  id: "CHEM216-LABB-LAB",
  name: "Organik Kimya Laboratuvarı (LAB)",
  instructor: "GENÇOĞLU, TÜRKAN",
  category: "CHEM",
  schedule: [{ pattern: "Tu", start: "11:30", end: "14:10" }],
},
{
  id: "CHEM216-LABC-LAB",
  name: "Organik Kimya Laboratuvarı (LAB)",
  instructor: "GENÇOĞLU, TÜRKAN",
  category: "CHEM",
  schedule: [{ pattern: "Th", start: "08:30", end: "11:10" }],
},
{
  id: "CHEM216-LABD-LAB",
  name: "Organik Kimya Laboratuvarı (LAB)",
  instructor: "GENÇOĞLU, TÜRKAN",
  category: "CHEM",
  schedule: [{ pattern: "Th", start: "11:30", end: "14:10" }],
},

// ============ CHEM301 – Fiziksel Kimya I ============
{
  id: "CHEM301-01-LEC",
  name: "Fiziksel Kimya I (LEC)",
  instructor: "KAYA, SARP",
  category: "CHEM",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "CHEM301-PSA-PRB",
  name: "Fiziksel Kimya I (PRB)",
  instructor: "KAYA, SARP",
  category: "CHEM",
  schedule: [{ pattern: "We", start: "17:30", end: "18:40" }],
},

// ============ CHEM301L – Fiziksel Kimya I Laboratuvarı ============
{
  id: "CHEM301L-LABA-LAB",
  name: "Fiziksel Kimya I Laboratuvarı (LAB)",
  instructor: "TATAR GÜNER, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "We", start: "08:30", end: "11:10" }],
},
{
  id: "CHEM301L-LABB-LAB",
  name: "Fiziksel Kimya I Laboratuvarı (LAB)",
  instructor: "TATAR GÜNER, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "We", start: "14:30", end: "17:10" }],
},
{
  id: "CHEM301L-LABC-LAB",
  name: "Fiziksel Kimya I Laboratuvarı (LAB)",
  instructor: "TATAR GÜNER, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "Fr", start: "08:30", end: "11:10" }],
},
{
  id: "CHEM301L-LABD-LAB",
  name: "Fiziksel Kimya I Laboratuvarı (LAB)",
  instructor: "TATAR GÜNER, PINAR",
  category: "CHEM",
  schedule: [{ pattern: "Fr", start: "14:30", end: "17:10" }],
},

// ============ CHEM303 – Atomik ve Moleküler Yapı ============
{
  id: "CHEM303-01-LEC",
  name: "Atomik ve Moleküler Yapı (LEC)",
  instructor: "DERELİ, BÜŞRA",
  category: "CHEM",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},

// ============ CHEM425 – Elektrokimya ============
{
  id: "CHEM425-01-LEC",
  name: "Elektrokimya (LEC)",
  instructor: "ÜNAL, UĞUR",
  category: "CHEM",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
// ============ CHBI201 – Kimya ve Biyoloji Mühendisliğinde Temel İlkeler ve Hesaplamalar ============
{
  id: "CHBI201-01-LEC",
  name: "Kimya ve Biyoloji Mühendisliğinde Temel İlkeler ve Hesaplamalar (LEC)",
  instructor: "YABACI, MELTEM",
  category: "CHBI",
  schedule: [{ pattern: "Mo", start: "13:00", end: "15:40" }],
},
{
  id: "CHBI201-PSA-PRB",
  name: "Kimya ve Biyoloji Mühendisliğinde Temel İlkeler ve Hesaplamalar (PRB)",
  instructor: "UZUN, ALPER",
  category: "CHBI",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},

// ============ CHBI300 – Biyokimya ============
{
  id: "CHBI300-01-LEC",
  name: "Biyokimya (LEC)",
  instructor: "KAVAKLI, HALİL",
  category: "CHBI",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},

// ============ CHBI300L – Biyokimya Laboratuvarı ============
{
  id: "CHBI300L-LABA-LAB",
  name: "Biyokimya Laboratuvarı (LAB)",
  instructor: "BARIŞ, İBRAHİM",
  category: "CHBI",
  schedule: [{ pattern: "Fr", start: "08:30", end: "11:10" }],
},
{
  id: "CHBI300L-LABB-LAB",
  name: "Biyokimya Laboratuvarı (LAB)",
  instructor: "BARIŞ, İBRAHİM",
  category: "CHBI",
  schedule: [{ pattern: "Fr", start: "11:30", end: "14:10" }],
},
{
  id: "CHBI300L-LABC-LAB",
  name: "Biyokimya Laboratuvarı (LAB)",
  instructor: "BARIŞ, İBRAHİM",
  category: "CHBI",
  schedule: [{ pattern: "We", start: "14:30", end: "17:10" }],
},

// ============ CHBI305 – Isı ve Kütle Transferi ============
{
  id: "CHBI305-01-LEC",
  name: "Isı ve Kütle Transferi (LEC)",
  instructor: "KIZILEL, SEDA",
  category: "CHBI",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},

// ============ CHBI402 – Kimya-Biyoloji Mühendisliği Laboratuvarı ============
{
  id: "CHBI402-01-LEC",
  name: "Kimya-Biyoloji Mühendisliği Laboratuvarı (LEC)",
  instructor: "ERKEY, CAN",
  category: "CHBI",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "CHBI402-LABA-LAB",
  name: "Kimya-Biyoloji Mühendisliği Laboratuvarı (LAB)",
  instructor: "ERKEY, CAN",
  category: "CHBI",
  schedule: [{ pattern: "Tu", start: "14:30", end: "17:10" }],
},
{
  id: "CHBI402-LABB-LAB",
  name: "Kimya-Biyoloji Mühendisliği Laboratuvarı (LAB)",
  instructor: "ERKEY, CAN",
  category: "CHBI",
  schedule: [{ pattern: "Th", start: "14:30", end: "17:10" }],
},
// ============ CHBI403 – Proses ve Ürün Tasarımı ============
{
  id: "CHBI403-01-LEC",
  name: "Proses ve Ürün Tasarımı (LEC)",
  instructor: "KESKİN, SEDA",
  category: "CHBI",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "CHBI403-LABA-LAB",
  name: "Proses ve Ürün Tasarımı (LAB)",
  instructor: "KESKİN, SEDA",
  category: "CHBI",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},
{
  id: "CHBI403-LABB-LAB",
  name: "Proses ve Ürün Tasarımı (LAB)",
  instructor: "KESKİN, SEDA",
  category: "CHBI",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============ CHBI415 – Rafineri Teknolojileri ============
{
  id: "CHBI415-01-LEC",
  name: "Rafineri Teknolojileri (LEC)",
  instructor: "UZUN, ALPER",
  category: "CHBI",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},

// ============ CHBI422 – Hesaplamalı Yapısal Biyoloji ============
{
  id: "CHBI422-01-LEC",
  name: "Hesaplamalı Yapısal Biyoloji (LEC)",
  instructor: "KESKİN, ÖZLEM",
  category: "CHBI",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},

// ============ CHBI430 – Sistem Biyolojisi ============
{
  id: "CHBI430-01-LEC",
  name: "Sistem Biyolojisi (LEC)",
  instructor: "TUNÇBAĞ, NURCAN",
  category: "CHBI",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},

// ============ CHBI432 – İlaç Salımı ============
{
  id: "CHBI432-01-LEC",
  name: "İlaç Salımı (LEC)",
  instructor: "KIZILEL, SEDA",
  category: "CHBI",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============ CHBI441 – Süreç Sistemleri Mühendisliği ============
{
  id: "CHBI441-01-LEC",
  name: "Süreç Sistemleri Mühendisliği (LEC)",
  instructor: "AYDIN, ERDAL",
  category: "CHBI",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============ CHBI443 – Kimya ve Biyoloji Mühendisliği için Malzeme Bilimleri ============
{
  id: "CHBI443-01-LEC",
  name: "Kimya ve Biyoloji Mühendisliği için Malzeme Bilimleri (LEC)",
  instructor: "ŞENSES, ERKAN",
  category: "CHBI",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
// ============ MECH201 – Statik ve Malzeme Mekaniği ============
{
  id: "MECH201-01-LEC",
  name: "Statik ve Malzeme Mekaniği (LEC)",
  instructor: "SÖZER, MURAT",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "MECH201-PSA-PRB",
  name: "Statik ve Malzeme Mekaniği (PRB)",
  instructor: "SÖZER, MURAT",
  category: "MECH",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============ MECH203 – Makina Mühendisliğinde Tasarıma Giriş ============
{
  id: "MECH203-01-LEC",
  name: "Makina Mühendisliğinde Tasarıma Giriş (LEC)",
  instructor: "LAZOĞLU, İSMAİL",
  category: "MECH",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "MECH203-PSA-PRB",
  name: "Makina Mühendisliğinde Tasarıma Giriş (PRB)",
  instructor: "LAZOĞLU, İSMAİL",
  category: "MECH",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:10" }],
},

// ============ MECH301 – Akışkanlar Mekaniği ============
{
  id: "MECH301-01-LEC",
  name: "Akışkanlar Mekaniği (LEC)",
  instructor: "MURADOĞLU, METİN",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "MECH301-PSA-PRB",
  name: "Akışkanlar Mekaniği (PRB)",
  instructor: "MURADOĞLU, METİN",
  category: "MECH",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},

// ============ MECH303 – Makina Tasarımı ============
{
  id: "MECH303-01-LEC",
  name: "Makina Tasarımı (LEC)",
  instructor: "ALACA, ERDEM",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
{
  id: "MECH303-LABA-LAB",
  name: "Makina Tasarımı (LAB)",
  instructor: "ALACA, ERDEM",
  category: "MECH",
  schedule: [{ pattern: "Fr", start: "11:30", end: "12:40" }],
},

// ============ MECH307 – Makine Mühendisliği için Sayısal Çözümleme ============
{
  id: "MECH307-01-LEC",
  name: "Makine Mühendisliği için Sayısal Çözümleme (LEC)",
  instructor: "SÖZER, MURAT",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "MECH307-PSA-PRB",
  name: "Makine Mühendisliği için Sayısal Çözümleme (PRB)",
  instructor: "SÖZER, MURAT",
  category: "MECH",
  schedule: [{ pattern: "We", start: "17:30", end: "18:40" }],
},
// ============ MECH308 – Sonlu Elemanlar Metoduyla Analiz ============
{
  id: "MECH308-01-LEC",
  name: "Sonlu Elemanlar Metoduyla Analiz (LEC)",
  instructor: "PEKKAN, KEREM",
  category: "MECH",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============ MECH401 – Makine Mühendisliği Laboratuarı ============
{
  id: "MECH401-01-LEC",
  name: "Makine Mühendisliği Laboratuarı (LEC)",
  instructor: "BEKER, LEVENT",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "MECH401-LABA-LAB",
  name: "Makine Mühendisliği Laboratuarı (LAB)",
  instructor: "BEKER, LEVENT",
  category: "MECH",
  schedule: [{ pattern: "Fr", start: "10:00", end: "11:10" }],
},
{
  id: "MECH401-LABB-LAB",
  name: "Makine Mühendisliği Laboratuarı (LAB)",
  instructor: "BEKER, LEVENT",
  category: "MECH",
  schedule: [{ pattern: "Fr", start: "17:30", end: "18:40" }],
},
{
  id: "MECH401-LABC-LAB",
  name: "Makine Mühendisliği Laboratuarı (LAB)",
  instructor: "BEKER, LEVENT",
  category: "MECH",
  schedule: [{ pattern: "Fr", start: "16:00", end: "17:10" }],
},
{
  id: "MECH401-LABD-LAB",
  name: "Makine Mühendisliği Laboratuarı (LAB)",
  instructor: "BEKER, LEVENT",
  category: "MECH",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},
{
  id: "MECH401-LABE-LAB",
  name: "Makine Mühendisliği Laboratuarı (LAB)",
  instructor: "BEKER, LEVENT",
  category: "MECH",
  schedule: [{ pattern: "Fr", start: "08:30", end: "09:40" }],
},
{
  id: "MECH401-LABF-LAB",
  name: "Makine Mühendisliği Laboratuarı (LAB)",
  instructor: "BEKER, LEVENT",
  category: "MECH",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============ MECH411 – Titreşim Teorisi ============
{
  id: "MECH411-01-LEC",
  name: "Titreşim Teorisi (LEC)",
  instructor: "BAŞDOĞAN, İPEK",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============ MECH422 – Hesaplamalı Akışkanlar Dinamiği ============
{
  id: "MECH422-01-LEC",
  name: "Hesaplamalı Akışkanlar Dinamiği (LEC)",
  instructor: "MURADOĞLU, METİN",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},

// ============ MECH428 – Havacılık ve Uzay Mühendisliğine Giriş ============
{
  id: "MECH428-01-LEC",
  name: "Havacılık ve Uzay Mühendisliğine Giriş (LEC)",
  instructor: "KARABEYOĞLU, ARİF",
  category: "MECH",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
// ============ MECH436 – Üretim Geleceği ============
{
  id: "MECH436-01-LEC",
  name: "Üretim Geleceği (LEC)",
  instructor: "LAZOĞLU, İSMAİL",
  category: "MECH",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============ MECH440 – Biyolojik Akışkanlar Mekaniği ============
{
  id: "MECH440-01-LEC",
  name: "Biyolojik Akışkanlar Mekaniği (LEC)",
  instructor: "PEKKAN, KEREM",
  category: "MECH",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},

// ============ MECH444 – Robotik ============
{
  id: "MECH444-01-LEC",
  name: "Robotik (LEC)",
  instructor: "BAŞDOĞAN, ÇAĞATAY",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},
{
  id: "MECH444-PSA-PRB",
  name: "Robotik (PRB)",
  instructor: "BAŞDOĞAN, ÇAĞATAY",
  category: "MECH",
  schedule: [{ pattern: "Fr", start: "13:00", end: "14:10" }],
},

// ============ MECH450 – Makine Mühendisliğinden Seçilmiş Konular ============
{
  id: "MECH450-01-LEC",
  name: "Makine Mühendisliğinden Seçilmiş Konular (LEC)",
  instructor: "KARABEYOĞLU, ARİF",
  category: "MECH",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},

// ============ MECH491 – Makine Mühendisliğinde Tasarım I ============
{
  id: "MECH491-01-LEC",
  name: "Makine Mühendisliğinde Tasarım I (LEC)",
  instructor: "BAŞDOĞAN, ÇAĞATAY / YABACI, MELTEM",
  category: "MECH",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
// ============ INDR100 – Endüstri Mühendisliğine Giriş ============
{
  id: "INDR100-01-LEC",
  name: "Endüstri Mühendisliğine Giriş (LEC)",
  instructor: "YABACI, MELTEM / YILDIZ, BARIŞ",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},

// ============ INDR201 – Ayrık Matematiksel Yapılar ============
{
  id: "INDR201-01-LEC",
  name: "Ayrık Matematiksel Yapılar (LEC)",
  instructor: "TANINMIŞ ERSÜS, KÜBRA / YABACI, MELTEM",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============ INDR202 – Mühendislik Ekonomisi ============
{
  id: "INDR202-01-LEC",
  name: "Mühendislik Ekonomisi (LEC)",
  instructor: "YABACI, MELTEM",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},

// ============ INDR220 – Yöneylem Araştırmaya Giriş ============
{
  id: "INDR220-01-LEC",
  name: "Yöneylem Araştırmaya Giriş (LEC)",
  instructor: "GÖNEN, MEHMET / YABACI, MELTEM",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============ INDR252 – Uygulamalı İstatistik ============
{
  id: "INDR252-01-LEC",
  name: "Uygulamalı İstatistik (LEC)",
  instructor: "YABACI, MELTEM / ÖRMECİ, LERZAN",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "INDR252-LABA-LAB",
  name: "Uygulamalı İstatistik (LAB)",
  instructor: "ÖRMECİ, LERZAN",
  category: "INDR",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============ INDR262 – Eniyileme Metotlarına Giriş ============
{
  id: "INDR262-01-LEC",
  name: "Eniyileme Metotlarına Giriş (LEC)",
  instructor: "MAHMOUDZADEH, HADI / YABACI, MELTEM",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
{
  id: "INDR262-PSA-PRB",
  name: "Eniyileme Metotlarına Giriş (PRB)",
  instructor: "MAHMOUDZADEH, HADI",
  category: "INDR",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},
// ============ INDR343 – Stokastik Modeller ============
{
  id: "INDR343-01-LEC",
  name: "Stokastik Modeller (LEC)",
  instructor: "MAHMOUDZADEH, HADI / YABACI, MELTEM",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},
{
  id: "INDR343-PSA-PRB",
  name: "Stokastik Modeller (PRB)",
  instructor: "MAHMOUDZADEH, HADI",
  category: "INDR",
  schedule: [{ pattern: "Mo", start: "17:30", end: "18:40" }],
},

// ============ INDR344 – Modelleme ve Benzetim ============
{
  id: "INDR344-01-LEC",
  name: "Modelleme ve Benzetim (LEC)",
  instructor: "TÜRKAY, METİN / YABACI, MELTEM",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "INDR344-LABA-LAB",
  name: "Modelleme ve Benzetim (LAB)",
  instructor: "TÜRKAY, METİN",
  category: "INDR",
  schedule: [{ pattern: "Th", start: "17:30", end: "18:40" }],
},

// ============ INDR363 – Matematiksel Programlama ============
{
  id: "INDR363-01-LEC",
  name: "Matematiksel Programlama (LEC)",
  instructor: "SALMAN, SİBEL / YABACI, MELTEM",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "INDR363-PSA-PRB",
  name: "Matematiksel Programlama (PRB)",
  instructor: "SALMAN, SİBEL",
  category: "INDR",
  schedule: [{ pattern: "Fr", start: "13:00", end: "14:10" }],
},

// ============ INDR371 – İşletme ve Tesis Tasarımı ============
{
  id: "INDR371-01-LEC",
  name: "İşletme ve Tesis Tasarımı (LEC)",
  instructor: "YABACI, MELTEM / YILDIZ, BARIŞ",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},
{
  id: "INDR371-PSA-PRB",
  name: "İşletme ve Tesis Tasarımı (PRB)",
  instructor: "YILDIZ, BARIŞ",
  category: "INDR",
  schedule: [{ pattern: "Tu", start: "17:30", end: "18:40" }],
},

// ============ INDR420 – Ağ Modelleri ve Optimizasyon ============
{
  id: "INDR420-01-LEC",
  name: "Ağ Modelleri ve Optimizasyon (LEC)",
  instructor: "SALMAN, SİBEL",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},

// ============ INDR430 – Karar Analizi ============
{
  id: "INDR430-01-LEC",
  name: "Karar Analizi (LEC)",
  instructor: "MAHMOUDZADEH, HADI",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},
// ============ INDR440 – Proje Yönetimi ============
{
  id: "INDR440-01-LEC",
  name: "Proje Yönetimi (LEC)",
  instructor: "OĞUZ, CEYDA",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},

// ============ INDR450 – Endüstri Mühendisliğinden Seçilmiş Konular ============
{
  id: "INDR450-01-LEC",
  name: "Endüstri Mühendisliğinden Seçilmiş Konular (LEC)",
  instructor: "TANINMIŞ ERSÜS, KÜBRA",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},

// ============ INDR481 – Bilişim Sistemleri ============
{
  id: "INDR481-01-LEC",
  name: "Bilişim Sistemleri (LEC)",
  instructor: "TURKAN, YASEMİN",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============ INDR483 – Tedarik Zinciri Modelleme ve Analizi ============
{
  id: "INDR483-01-LEC",
  name: "Tedarik Zinciri Modelleme ve Analizi (LEC)",
  instructor: "TÜRKAY, METİN",
  category: "INDR",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},

// ============ INDR491 – Endüstri Mühendisliğinde Tasarım I ============
{
  id: "INDR491-01-LEC",
  name: "Endüstri Mühendisliğinde Tasarım I (LEC)",
  instructor: "AKAN, MUSTAFA / YABACI, MELTEM",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},

// ============ INDR492 – Endüstri Mühendisliğinde Tasarım II ============
{
  id: "INDR492-01-LEC",
  name: "Endüstri Mühendisliğinde Tasarım II (LEC)",
  instructor: "OĞUZ, CEYDA",
  category: "INDR",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},
// ============ PSYC100 – Psikoloji ============
{
  id: "PSYC100-01-LEC",
  name: "Psikoloji (LEC)",
  instructor: "SEÇER, İLMİYE",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "PSYC100-02-LEC",
  name: "Psikoloji (LEC)",
  instructor: "SEÇER, İLMİYE",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},

// ============ PSYC201 – Davranış Bilimlerinde ve Sosyal Bilimlerde Bilimsel Yöntemler ============
{
  id: "PSYC201-01-LEC",
  name: "Davranış Bilimlerinde ve Sosyal Bilimlerde Bilimsel Yöntemler (LEC)",
  instructor: "CEMALCILAR, ZEYNEP",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "PSYC201-02-LEC",
  name: "Davranış Bilimlerinde ve Sosyal Bilimlerde Bilimsel Yöntemler (LEC)",
  instructor: "KİSBU SAKARYA, YASEMİN",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},

// ============ PSYC204 – Sosyal Psikoloji ============
{
  id: "PSYC204-01-LEC",
  name: "Sosyal Psikoloji (LEC)",
  instructor: "CEMALCILAR, ZEYNEP",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "PSYC204-02-LEC",
  name: "Sosyal Psikoloji (LEC)",
  instructor: "TURAN, BÜLENT",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }],
},

// ============ PSYC205 – Öğrenme ve Bilişm Psikolojisi ============
{
  id: "PSYC205-01-LEC",
  name: "Öğrenme ve Bilişm Psikolojisi (LEC)",
  instructor: "GÜLGÖZ, SAMİ",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},
{
  id: "PSYC205-02-LEC",
  name: "Öğrenme ve Bilişm Psikolojisi (LEC)",
  instructor: "BODUROĞLU, AYŞECAN",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }],
},

// ============ PSYC206 – Yaşam Boyu Gelişim ============
{
  id: "PSYC206-01-LEC",
  name: "Yaşam Boyu Gelişim (LEC)",
  instructor: "ALTINOK, NAZLI",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "PSYC206-02-LEC",
  name: "Yaşam Boyu Gelişim (LEC)",
  instructor: "KÜNTAY, AYLİN",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============ PSYC208 – Aile Psikolojisi ============
{
  id: "PSYC208-01-LEC",
  name: "Aile Psikolojisi (LEC)",
  instructor: "BAYDAR, NAZLI",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }],
},

// ============ PSYC210 – Psikolojide Temel Konular ============
{
  id: "PSYC210-01-LEC",
  name: "Psikolojide Temel Konular (LEC)",
  instructor: "SEÇER, İLMİYE",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},

// ============ PSYC220 – Beyin ve Davranış ============
{
  id: "PSYC220-01-LEC",
  name: "Beyin ve Davranış (LEC)",
  instructor: "ŞENTÜRK, GÖZDE",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
{
  id: "PSYC220-02-LEC",
  name: "Beyin ve Davranış (LEC)",
  instructor: "ESKENAZI, TERRY",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},

// ============ PSYC232 – Deneysel Psikoloji ============
{
  id: "PSYC232-01-LEC",
  name: "Deneysel Psikoloji (LEC)",
  instructor: "ÇETİN, OSMAN GÖRKEM",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},

// ============ PSYC301 – Psikolojide Araştırma Yöntemleri ============
{
  id: "PSYC301-01-LEC",
  name: "Psikolojide Araştırma Yöntemleri (LEC)",
  instructor: "ŞENTÜRK, GÖZDE",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }],
},
{
  id: "PSYC301-02-LEC",
  name: "Psikolojide Araştırma Yöntemleri (LEC)",
  instructor: "ŞENTÜRK, GÖZDE",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "PSYC301-01-LABA",
  name: "Psikolojide Araştırma Yöntemleri (LAB)",
  instructor: "ŞENTÜRK, GÖZDE",
  category: "PSYC",
  schedule: [{ pattern: "Fr", start: "16:00", end: "17:10" }],
},
{
  id: "PSYC301-02-LABB",
  name: "Psikolojide Araştırma Yöntemleri (LAB)",
  instructor: "ŞENTÜRK, GÖZDE",
  category: "PSYC",
  schedule: [{ pattern: "We", start: "17:30", end: "18:40" }],
},

// ============ PSYC302 – Psikolojide Ölçme ve Değerlendirme ============
{
  id: "PSYC302-01-LEC",
  name: "Psikolojide Ölçme ve Değerlendirme (LEC)",
  instructor: "AYTÜRK, EZGİ",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},

// ============ PSYC303 – Psikopatolojiye Giriş ============
{
  id: "PSYC303-01-LEC",
  name: "Psikopatolojiye Giriş (LEC)",
  instructor: "ACARTÜRK, ZEYNEP CEREN",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }],
},
// ============ PSYC305 – Kişilik Kuramları ============
{
  id: "PSYC305-01-LEC",
  name: "Kişilik Kuramları (LEC)",
  instructor: "URGANCİ, BETÜL",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }],
},
{
  id: "PSYC305-02-LEC",
  name: "Kişilik Kuramları (LEC)",
  instructor: "ERDEM, GİZEM",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }],
},

// ============ PSYC321 – Sosyal Biliş ============
{
  id: "PSYC321-01-LEC",
  name: "Sosyal Biliş (LEC)",
  instructor: "ESKENAZI, TERRY",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},

// ============ PSYC325 – Davranışsal & Deneysel Ekonomi ============
{
  id: "PSYC325-01-LEC",
  name: "Davranışsal & Deneysel Ekonomi (LEC)",
  instructor: "ERTAÇ, SEDA",
  category: "PSYC",
  schedule: [{ pattern: "Fr", start: "08:30", end: "11:10" }],
},

// ============ PSYC335 – Tüketici Davranışı ============
{
  id: "PSYC335-01-LEC",
  name: "Tüketici Davranışı (LEC)",
  instructor: "BİLGİN, BALER",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }],
},
{
  id: "PSYC335-02-LEC",
  name: "Tüketici Davranışı (LEC)",
  instructor: "BİLGİN, BALER",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }],
},
{
  id: "PSYC335-03-LEC",
  name: "Tüketici Davranışı (LEC)",
  instructor: "BİLGİN, BALER",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},

// ============ PSYC342 – Örgütsel Davranışa Giriş ============
{
  id: "PSYC342-01-LEC",
  name: "Örgütsel Davranışa Giriş (LEC)",
  instructor: "AKSOY, EDA",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }],
},

// ============ PSYC357 – Psikolojiden Seçilmiş Konular ============
{
  id: "PSYC357-01-LEC",
  name: "Psikolojiden Seçilmiş Konular (LEC)",
  instructor: "Staff",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }],
},

// ============ PSYC431 – İnsan Belleği ============
{
  id: "PSYC431-01-LEC",
  name: "İnsan Belleği (LEC)",
  instructor: "GÜLGÖZ, SAMİ",
  category: "PSYC",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }],
},
{
  id: "PSYC443-01-LEC",
  name: "PSYC 443 (LEC)",
  instructor: "ALTINOK, NAZLI",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }]
},
{
  id: "PSYC445-01-LEC",
  name: "Bilişsel Gelişim (LEC)",
  instructor: "GÖKSUN, TİLBE",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }]
},
{
  id: "PSYC454-01-LEC",
  name: "Psikolojiden Seçilmiş Konular (LEC)",
  instructor: "URGANCI, BETÜL",
  category: "PSYC",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }]
},
{
  id: "ASIU102-01-LEC",
  name: "Öteki’ni Kurgulamak (LEC)",
  instructor: "ERDENER, JASMINE",
  category: "ASIU",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }]
},
{
  id: "ASIU102-02-LEC",
  name: "Öteki’ni Kurgulamak (LEC)",
  instructor: "ARSLAN, CEYLAN CEYHUN",
  category: "ASIU",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }]
},
{
  id: "ASIU102-03-LEC",
  name: "Öteki’ni Kurgulamak (LEC)",
  instructor: "USLU, MEHMET FATİH",
  category: "ASIU",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }]
},
{
  id: "ASIU107-01-LEC",
  name: "Sanat ve Mimarlının Dönüm Noktaları (LEC)",
  instructor: "JEVTIC, IVANA",
  category: "ASIU",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }]
},
{
  id: "ASIU109-01-LEC",
  name: "20. Yüzyılda Müzik ve Dans Sanatı (LEC)",
  instructor: "BAYSAL, OZAN / DEHMEN, BEDİRHAN",
  category: "ASIU",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }]
},
{
  id: "ASIU109-02-LEC",
  name: "20. Yüzyılda Müzik ve Dans Sanatı (LEC)",
  instructor: "BAYSAL, OZAN / DEHMEN, BEDİRHAN",
  category: "ASIU",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "ASIU117-01-LEC",
  name: "Edebiyatta Kadın ve Toplumsal Cinsiyet Rolleri (LEC)",
  instructor: "ŞENKOL, GÜLŞAH",
  category: "ASIU",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }]
},
{
  id: "ASIU117-02-LEC",
  name: "Edebiyatta Kadın ve Toplumsal Cinsiyet Rolleri (LEC)",
  instructor: "ŞENKOL, GÜLŞAH",
  category: "ASIU",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }]
},
{
  id: "ASIU117-03-LEC",
  name: "Edebiyatta Kadın ve Toplumsal Cinsiyet Rolleri (LEC)",
  instructor: "ŞENKOL, GÜLŞAH",
  category: "ASIU",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }]
},
{
  id: "ASIU120-01-LEC",
  name: "Çağlar Boyunca İnsan İmgeleri (LEC)",
  instructor: "Staff",
  category: "ASIU",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "ASIU120-02-LEC",
  name: "Çağlar Boyunca İnsan İmgeleri (LEC)",
  instructor: "Staff",
  category: "ASIU",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }]
},
{
  id: "ACCT201-01-LEC",
  name: "Finansal Muhasebe (LEC)",
  instructor: "TOKSÖZ, TUBA",
  category: "ACCT",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "ACCT201-02-LEC",
  name: "Finansal Muhasebe (LEC)",
  instructor: "TOKSÖZ, TUBA",
  category: "ACCT",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }]
},
{
  id: "ACCT201-03-LEC",
  name: "Finansal Muhasebe (LEC)",
  instructor: "TOKSÖZ, TUBA",
  category: "ACCT",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }]
},
{
  id: "ACCT201-04-LEC",
  name: "Finansal Muhasebe (LEC)",
  instructor: "SELVİLİ, ZEYKIYE",
  category: "ACCT",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }]
},
{
  id: "ACCT201-05-LEC",
  name: "Finansal Muhasebe (LEC)",
  instructor: "SELVİLİ, ZEYKIYE",
  category: "ACCT",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }]
},
{
  id: "ACCT202-01-LEC",
  name: "Yönetim Muhasebesi (LEC)",
  instructor: "ÖZAKHUN, DENİZ LEVENT",
  category: "ACCT",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }]
},
{
  id: "ACCT202-02-LEC",
  name: "Yönetim Muhasebesi (LEC)",
  instructor: "ÖZAKHUN, DENİZ LEVENT",
  category: "ACCT",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "ACCT202-03-LEC",
  name: "Yönetim Muhasebesi (LEC)",
  instructor: "ÖZAKHUN, DENİZ LEVENT",
  category: "ACCT",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }]
},
{
  id: "ACCT321-01-LEC",
  name: "Finansal Tabloların Analizi (LEC)",
  instructor: "YILDIZHAN, ÇELİM",
  category: "ACCT",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }]
},
{
  id: "HIST103-01-LEC",
  name: "Tarihte Araştırma Yöntemleri (LEC)",
  instructor: "TINAZ, KEREM",
  category: "HIST",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }]
},
{
  id: "HIST203-01-LEC",
  name: "Klasik Dönemde Osmanlı İmparatorluğu (LEC)",
  instructor: "WINTER, STEFAN",
  category: "HIST",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "HIST206-01-LEC",
  name: "Fransız Devriminden İtibaren Avrupa (LEC)",
  instructor: "BARLAS, DİLEK; COŞKUN, AHMET TALHA",
  category: "HIST",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }]
},
{
  id: "HIST216-01-LEC",
  name: "Ortadoğu Tarihi (LEC)",
  instructor: "WINTER, STEFAN",
  category: "HIST",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }]
},
{
  id: "HIST300-01-LEC",
  name: "Modern Türkiye Tarihi (LEC)",
  instructor: "DALOĞLU, EDA; PALAZ, CENK",
  category: "HIST",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }]
},
{
  id: "HIST300-02-LEC",
  name: "Modern Türkiye Tarihi (LEC)",
  instructor: "DALOĞLU, EDA; PALAZ, CENK",
  category: "HIST",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }]
},
{
  id: "HIST300-03-LEC",
  name: "Modern Türkiye Tarihi (LEC)",
  instructor: "DALOĞLU, EDA; PALAZ, CENK",
  category: "HIST",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }]
},
{
  id: "HIST300-04-LEC",
  name: "Modern Türkiye Tarihi (LEC)",
  instructor: "DALOĞLU, EDA; PALAZ, CENK",
  category: "HIST",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }]
},
{
  id: "HIST308-01-LEC",
  name: "Siyasal Düşünce Tarihi (LEC)",
  instructor: "BAŞDAŞ, UMUR",
  category: "HIST",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }]
},
{
  id: "HIST308-02-LEC",
  name: "Siyasal Düşünce Tarihi (LEC)",
  instructor: "EROZAN, BOĞAÇ",
  category: "HIST",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }]
},

{
  id: "HIST319-01-LEC",
  name: "Tarihte Akdeniz 16-21 Yüzyıllar (LEC)",
  instructor: "RAPPAS, ALEXIS",
  category: "HIST",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }]
},
{
  id: "HIST335-01-LEC",
  name: "Osmanlı İmparatorluğu Şehir Tarihi, 1800-1918 (LEC)",
  instructor: "KÖKSAL, YONCA",
  category: "HIST",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }]
},
{
  id: "HIST414-01-LEC",
  name: "Nicel Tarih (LEC)",
  instructor: "KABADAYI, MUSTAFA ERDEM",
  category: "HIST",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }]
},
{
  id: "ETHC101-01-LEC",
  name: "Kurumlarda ve Toplumda Etik (LEC)",
  instructor: "DİREK, ZEYNEP",
  category: "ETHC",
  schedule: [{ pattern: "MoWe", start: "08:30", end: "09:40" }]
},
{
  id: "ETHC103-01-LEC",
  name: "İnsan Hakları (LEC)",
  instructor: "ÇİFÇİ, HASAN BASRİ",
  category: "ETHC",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }]
},
{
  id: "ETHC103-02-LEC",
  name: "İnsan Hakları (LEC)",
  instructor: "ÇİFÇİ, HASAN BASRİ",
  category: "ETHC",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }]
},
{
  id: "ETHC103-03-LEC",
  name: "İnsan Hakları (LEC)",
  instructor: "EROZAN, BOĞAÇ",
  category: "ETHC",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }]
},
{
  id: "ETHC105-01-LEC",
  name: "Etik ve Gündelik Yaşam (LEC)",
  instructor: "ŞİMŞON, ELİS",
  category: "ETHC",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }]
},
{
  id: "ETHC113-01-LEC",
  name: "Etik Temellerin Arayışı (LEC)",
  instructor: "SARAÇ, NALAN",
  category: "ETHC",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }]
},
{
  id: "ETHC113-02-LEC",
  name: "Etik Temellerin Arayışı (LEC)",
  instructor: "SARAÇ, NALAN",
  category: "ETHC",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "ETHC113-03-LEC",
  name: "Etik Temellerin Arayışı (LEC)",
  instructor: "SARAÇ, NALAN",
  category: "ETHC",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }]
},
{
  id: "ETHC113-04-LEC",
  name: "Etik Temellerin Arayışı (LEC)",
  instructor: "SARAÇ, NALAN",
  category: "ETHC",
  schedule: [{ pattern: "TuTh", start: "08:30", end: "09:40" }]
},
{
  id: "ETHC113-05-LEC",
  name: "Etik Temellerin Arayışı (LEC)",
  instructor: "SARAÇ, NALAN",
  category: "ETHC",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }]
},
{
  id: "INTL101-01-LEC",
  name: "Siyaset Bilimine Giriş (LEC)",
  instructor: "EROZAN, BOĞAÇ",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "INTL101-02-LEC",
  name: "Siyaset Bilimine Giriş (LEC)",
  instructor: "EROZAN, BOĞAÇ",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }]
},
{
  id: "INTL201-01-LEC",
  name: "Sosyal Bilimler için Araştırma Metodları (LEC)",
  instructor: "ERTAN, GÜNEŞ",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }]
},
{
  id: "INTL203-01-LEC",
  name: "Uluslararası İlişkilere Giriş (LEC)",
  instructor: "ŞAN AKCA, BELGİN",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }]
},
{
  id: "INTL203-02-LEC",
  name: "Uluslararası İlişkilere Giriş (LEC)",
  instructor: "ŞAN AKCA, BELGİN",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }]
},
{
  id: "INTL204-01-LEC",
  name: "Karşılaştırmalı Siyasete Giriş (LEC)",
  instructor: "Staff",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }]
},
{
  id: "INTL301-01-LEC",
  name: "Türk Anayasa Sistemi (LEC)",
  instructor: "EROZAN, BOĞAÇ",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }]
},
{
  id: "INTL307-01-LEC",
  name: "Politika Analizine Giriş (LEC)",
  instructor: "ERTAN, GÜNEŞ",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "13:00", end: "14:10" }]
},
{
  id: "INTL308-01-LEC",
  name: "Siyasal Düşünce Tarihi (LEC)",
  instructor: "BAŞDAŞ, UMUR",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "10:00", end: "11:10" }]
},
{
  id: "INTL308-02-LEC",
  name: "Siyasal Düşünce Tarihi (LEC)",
  instructor: "EROZAN, BOĞAÇ",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }]
},
{
  id: "INTL308-03-LEC",
  name: "Siyasal Düşünce Tarihi (LEC)",
  instructor: "ÇİFÇİ, HASAN BASRİ",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }]
},

{
  id: "INTL313-01-LEC",
  name: "Küresel Siyasal Ekonomiye Giriş (LEC)",
  instructor: "ÖNIŞ, ZİYA",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }]
},
{
  id: "INTL330-01-LEC",
  name: "Avrupa Birliğinde Siyasal Kurumlar ve Siyasal Hayat (LEC)",
  instructor: "RUMELİLİ, BAHAR",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "INTL345-01-LEC",
  name: "Siyasal Partiler ve Çıkar Grupları (LEC)",
  instructor: "ÇARKOĞLU, ALİ",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }]
},
{
  id: "INTL365-01-LEC",
  name: "Karşılıklı Bağımlılık Dünyasında Hayatta Kalma ve Refah (LEC)",
  instructor: "ANGIN, MERİH",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},
{
  id: "INTL374-01-LEC",
  name: "Uluslararası Uyuşmazlık ve Güvenlik (LEC)",
  instructor: "BAYER, REŞAT",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "13:00", end: "14:10" }]
},
{
  id: "INTL375-01-LEC",
  name: "Avrasya: 1914’ten Bugüne Siyaset ve Toplum (LEC)",
  instructor: "AKTÜRK, SENER",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }]
},
{
  id: "INTL401-01-LEC",
  name: "Politika Tasarımı ve Uygulama (LEC)",
  instructor: "BAKIR, CANER",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "11:30", end: "12:40" }]
},
{
  id: "INTL410-01-LEC",
  name: "Türkiye'nin Ekonomi Politiği (LEC)",
  instructor: "BAKIR, CANER",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "10:00", end: "11:10" }]
},

{
  id: "INTL430-01-LEC",
  name: "Uluslararası Siyasal İktisat (LEC)",
  instructor: "BAKIR, CANER",
  category: "INTL",
  schedule: [{ pattern: "Mo", start: "08:30", end: "11:10" }]
},
{
  id: "INTL435-01-LEC",
  name: "Uluslararası Göç Alanında İleri Konular (LEC)",
  instructor: "ÜSTÜBİCİ ÖNAY, AYŞEN EZGİ",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "14:30", end: "15:40" }]
},
{
  id: "INTL447-01-LEC",
  name: "Avrupa Dış Politikası (LEC)",
  instructor: "RUMELİLİ, BAHAR",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "14:30", end: "15:40" }]
},
{
  id: "INTL450-01-LEC",
  name: "Uluslararası İlişkilerden Seçilmiş Konular (LEC)",
  instructor: "NEYZİ, MEHMET ALİ",
  category: "INTL",
  schedule: [{ pattern: "TuTh", start: "16:00", end: "17:10" }]
},
{
  id: "INTL482-01-LEC",
  name: "Anket Araştırma Yöntemleri (LEC)",
  instructor: "ÇARKOĞLU, ALİ",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "16:00", end: "17:10" }]
},
{
  id: "INTL499-01-LEC",
  name: "Uluslararası İlişkilerde Bütünleştirici Çalışmalar (LEC)",
  instructor: "BAYER, REŞAT; TURPER, SEDEF",
  category: "INTL",
  schedule: [{ pattern: "MoWe", start: "11:30", end: "12:40" }]
}

];

function clamp(v: number, min: number, max: number) { return Math.max(min, Math.min(max, v)); }
function toDisplayHM(totalMinutes: number) {
  const h = Math.floor(totalMinutes / 60); const m = totalMinutes % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(h)}:${pad(m)}`;
}
function pxPerMinute(containerHeight: number) {
  const totalMin = (END_HOUR - START_HOUR) * 60; return containerHeight / totalMin;
}
function buildTimeGrid() { const hours: number[] = []; for (let h = START_HOUR; h <= END_HOUR; h++) hours.push(h); return hours; }
function hasConflict(events: any[], target: any) {
  return events.some((e) => {
    if (e.day !== target.day) return false;
    const a1 = e.startMin, a2 = e.startMin + e.durationMin;
    const b1 = target.startMin, b2 = target.startMin + target.durationMin;
    return Math.max(a1, b1) < Math.min(a2, b2);
  });
}
function colorForCategory(cat: string) {
  switch (cat) {
    case "COMP": return "#2563eb";
    case "MATH": return "#16a34a";
    case "ELEC": return "#f59e0b";
    case "PHYS": return "#0ea5e9";
		case "TURK": return "#fd0b0bff";
		case "ACWR": return "#0ee936ff";
		case "SOSC": return "#b8f739ff";
		case "ECON": return "#111ce5ff";
		case "MBGE": return "#11e52dff";
		case "CHEM": return "#e51169ff";
		case "CHBI": return "#8df210ff";
		case "MECH": return "#040247ff";
		case "INDR": return "#db1eafff";
		case "PSYC": return "#769817ff";
		case "ASIU": return "#204699ff";
		case "ACCT": return "#37b360ff";
		case "HIST": return "#f57d14ff";
		case "ETHC": return "#741340ff";
		case "INTL": return "#1a4d77ff";
    default: return "#7c3aed";
  }
}
const toMin = (hhmm: string) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };

export default function WeeklyScheduler() {
  const [events, setEvents] = useLocalStorage("scheduler.events.v1", [] as any[]);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");
  const [height, setHeight] = useState(800);
  const [customDialogOpen, setCustomDialogOpen] = useState(false);
  const [customCourse, setCustomCourse] = useState({ code: "", name: "", category: "OTHER", pattern: "MoWe", start: "09:00", end: "10:30" });

  const ppm = useMemo(() => pxPerMinute(height), [height]);
  const hours = useMemo(() => buildTimeGrid(), []);

  const filteredCatalog = useMemo(() => {
    return COURSE_CATALOG
      .filter((c) => (activeTab === "ALL" ? true : c.category === activeTab))
      .filter((c) => c.id.toLowerCase().includes(search.toLowerCase()) || c.name.toLowerCase().includes(search.toLowerCase()));
  }, [activeTab, search]);

  function onGridClick(dayIndex: number, minuteFromStart: number) {
    if (!selectedCourse) return;
    const startMin = START_HOUR * 60 + minuteFromStart;

    // Seçili derste start-end varsa, süreyi ondan hesapla
    let duration = 90;
    const s0 = selectedCourse.schedule?.[0];
    if (s0?.start && s0?.end) duration = Math.max(30, toMin(s0.end) - toMin(s0.start));
    else if (selectedCourse.defaultDurationMin || selectedCourse.duration) duration = selectedCourse.defaultDurationMin ?? selectedCourse.duration;

    const clampedDuration = clamp(duration, 30, 300);
    if (startMin + clampedDuration > END_HOUR * 60) return;

    const newEvent = {
      id: `${selectedCourse.id}-${Date.now()}`,
      day: dayIndex,
      courseId: selectedCourse.id,
      title: `${selectedCourse.id} · ${(selectedCourse.instructor || selectedCourse.name)}`,
      color: colorForCategory(selectedCourse.category),
      startMin,
      durationMin: clampedDuration,
      category: selectedCourse.category,
    };
    if (hasConflict(events, newEvent)) { alert("Bu saat aralığında başka bir ders var."); return; }
    setEvents([...events, newEvent]);
  }

  function removeEvent(id: string) { setEvents((prev) => prev.filter((e) => e.id !== id)); }
  function removeEventsByCourse(courseId: string) { setEvents((prev) => prev.filter((e) => e.courseId !== courseId)); }

  function exportJSON() {
    const blob = new Blob([JSON.stringify({ events }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "ders_programi.json"; a.click(); URL.revokeObjectURL(url);
  }
  function importJSON(evt: React.ChangeEvent<HTMLInputElement>) {
    const file = evt.target.files?.[0]; if (!file) return; const reader = new FileReader();
    reader.onload = () => { try { const data = JSON.parse(String(reader.result)); if (Array.isArray(data.events)) setEvents(data.events); } catch { alert("Geçersiz JSON dosyası"); } };
    reader.readAsText(file);
  }

  function autoPlaceCourse(course: any) {
    if (!course.schedule || course.schedule.length === 0) { alert("Bu ders için tanımlı bir program yok."); return; }
    const dayMap: Record<string, number> = { Mo: 0, Tu: 1, We: 2, Th: 3, Fr: 4, Sa: 5, Su: 6 };
    const newEvents: any[] = [];
    for (const s of course.schedule) {
      const pattern = String(s.pattern || "");
      for (let i = 0; i < pattern.length; ) {
        const token = pattern.slice(i, i + 2);
        if (!(token in dayMap)) break;
        const d = dayMap[token]; i += 2;
        const startMinAbs = toMin(s.start);
        const endMinAbs = s.end ? toMin(s.end) : (startMinAbs + (s.durationMin || course.defaultDurationMin || 90));
        const duration = Math.max(30, endMinAbs - startMinAbs);
        const ev = {
          id: `${course.id}-${token}-${s.start}-${d}-${Date.now()}-${Math.random()}`,
          day: d, courseId: course.id, title: `${course.id} · ${course.name}`,
          color: colorForCategory(course.category), startMin: startMinAbs, durationMin: duration, category: course.category
        };
        if (!hasConflict(events.concat(newEvents), ev)) newEvents.push(ev);
      }
    }
    if (newEvents.length === 0) { alert("Çakışma nedeniyle yerleştirilemedi."); return; }
    setEvents((prev) => [...prev, ...newEvents]);
  }

  function clearAll() { if (confirm("Tüm yerleştirilmiş dersler silinsin mi?")) setEvents([]); }

  function addCustomCourse() {
    if (!customCourse.code || !customCourse.name || !customCourse.start || !customCourse.end) return;
    const newCourse = {
      id: customCourse.code.trim(),
      name: customCourse.name.trim(),
      category: (customCourse.category || "OTHER").toUpperCase(),
      schedule: [ { pattern: customCourse.pattern || "MoWe", start: customCourse.start, end: customCourse.end } ],
    };
    setSelectedCourse(newCourse); setCustomDialogOpen(false);
  }

  const scheduleText = (course: any) =>
    Array.isArray(course.schedule)
      ? course.schedule.map((s: any) => s.end ? `${s.pattern} ${s.start}–${s.end}` : `${s.pattern} ${s.start}`).join(" · ")
      : "(manuel)";

  return (
    <div className="w-full h-full p-4 md:p-6 grid grid-cols-1 xl:grid-cols-12 gap-4">
      <Card className="xl:col-span-7 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl">Haftalık Plan</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={clearAll}><Undo2 className="h-4 w-4 mr-2" /> Temizle</Button>
            <Button variant="outline" size="sm" onClick={exportJSON}><Download className="h-4 w-4 mr-2" /> Dışa Aktar</Button>
            <label className="inline-flex items-center gap-2 cursor-pointer text-sm px-3 py-2 border rounded-lg">
              <Upload className="h-4 w-4" /> İçe Aktar
              <input type="file" accept="application/json" className="hidden" onChange={importJSON} />
            </label>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-start">
            <div className="w-16 shrink-0">
              {hours.map((h) => (
                <div key={h} className="relative text-xs h-[64px] flex items-start justify-end pr-2 text-muted-foreground">
                  <span className="translate-y-[-0.5rem]">{`${String(h).padStart(2, "0")}:00`}</span>
                </div>
              ))}
            </div>
            <div className="flex-1 grid grid-cols-7 gap-2">
              {DAYS.map((day, di) => (
                <DayColumn key={day} dayLabel={day} dayIndex={di} events={events.filter((e) => e.day === di)} onGridClick={onGridClick} height={height} setHeight={setHeight} ppm={ppm} removeEvent={removeEvent} />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="xl:col-span-5 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl">Dersler</CardTitle>
          <Dialog open={customDialogOpen} onOpenChange={setCustomDialogOpen}>
            <DialogTrigger asChild><Button size="sm"><Plus className="h-4 w-4 mr-2" />Özel</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Özel Ders Ekle</DialogTitle></DialogHeader>
              <div className="grid gap-3">
                <div className="grid grid-cols-2 gap-2">
                  <div><label className="text-sm">Kod</label><Input value={customCourse.code} onChange={(e)=>setCustomCourse({...customCourse, code:e.target.value})} placeholder="e.g. COMP132"/></div>
                  <div><label className="text-sm">Kategori</label><Input value={customCourse.category} onChange={(e)=>setCustomCourse({...customCourse, category:e.target.value.toUpperCase()})} placeholder="COMP / MATH / ELEC / OTHER"/></div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div><label className="text-sm">Pattern</label><Input value={customCourse.pattern} onChange={(e)=>setCustomCourse({...customCourse, pattern:e.target.value})} placeholder="MoWe / TuTh / Fr"/></div>
                  <div><label className="text-sm">Başlangıç</label><Input value={customCourse.start} onChange={(e)=>setCustomCourse({...customCourse, start:e.target.value})} placeholder="09:00"/></div>
                  <div><label className="text-sm">Bitiş</label><Input value={customCourse.end} onChange={(e)=>setCustomCourse({...customCourse, end:e.target.value})} placeholder="10:30"/></div>
                </div>
                <div><label className="text-sm">Ad</label><Input value={customCourse.name} onChange={(e)=>setCustomCourse({...customCourse, name:e.target.value})} placeholder="Project / Seminar"/></div>
              </div>
              <DialogFooter><Button onClick={addCustomCourse}>Seç & Yerleştir</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="flex flex-wrap gap-2 overflow-x-auto pb-1 pr-1">
              <TabsTrigger value="ALL">Tümü</TabsTrigger>
              <TabsTrigger value="COMP">COMP</TabsTrigger>
              <TabsTrigger value="MATH">MATH</TabsTrigger>
              <TabsTrigger value="ELEC">ELEC</TabsTrigger>
              <TabsTrigger value="PHYS">PHYS</TabsTrigger>
							<TabsTrigger value="TURK">TURK</TabsTrigger>
							<TabsTrigger value="ACWR">ACWR</TabsTrigger>
							<TabsTrigger value="SOSC">SOSC</TabsTrigger>
							<TabsTrigger value="ECON">ECON</TabsTrigger>
							<TabsTrigger value="MBGE">MBGE</TabsTrigger>
							<TabsTrigger value="CHEM">CHEM</TabsTrigger>
							<TabsTrigger value="CHBI">CHBI</TabsTrigger>
							<TabsTrigger value="MECH">MECH</TabsTrigger>
							<TabsTrigger value="INDR">INDR</TabsTrigger>
							<TabsTrigger value="PSYC">PSYC</TabsTrigger>
							<TabsTrigger value="ASIU">ASIU</TabsTrigger>
							<TabsTrigger value="ACCT">ACCT</TabsTrigger>
							<TabsTrigger value="HIST">HIST</TabsTrigger>
							<TabsTrigger value="ETHC">ETHC</TabsTrigger>
							<TabsTrigger value="INTL">ETHC</TabsTrigger>
            </TabsList>
            <div className="mt-3 flex items-center gap-2"><Search className="h-4 w-4 text-muted-foreground"/><Input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Ara: kod / ad"/></div>
            <TabsContent value={activeTab} className="mt-4">
              <ScrollArea className="h-[520px] pr-2">
                <div className="grid gap-2">
                  {filteredCatalog.map((c) => (
                    <CourseRow key={c.id} course={c} selected={selectedCourse?.id===c.id} onSelect={()=>setSelectedCourse(c)} onAutoPlace={()=>autoPlaceCourse(c)} onRemoveCourse={()=>removeEventsByCourse(c.id)} scheduleText={scheduleText(c)} />
                  ))}
                </div>
              </ScrollArea>
              {selectedCourse && (<div className="mt-3 text-xs text-muted-foreground">Seçildi: <b>{selectedCourse.id}</b> – Sol tarafta saat hücresine tıklayarak yerleştirin veya <b>Otomatik</b> butonunu kullanın.</div>)}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

function DayColumn({ dayLabel, dayIndex, events, onGridClick, height, setHeight, ppm, removeEvent }:{
  dayLabel: string, dayIndex: number, events: any[], onGridClick: (d:number,m:number)=>void,
  height: number, setHeight: (n:number)=>void, ppm: number, removeEvent: (id:string)=>void
}) {
  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const minuteFromStart = Math.round((y / ppm) / SLOT_MIN) * SLOT_MIN;
    onGridClick(dayIndex, minuteFromStart);
  }
  return (
    <div className="flex flex-col">
      <div className="text-center font-medium mb-2">{dayLabel}</div>
      <div className="relative border rounded-2xl bg-white overflow-hidden shadow-sm" style={{ height }} onClick={handleClick}>
        {Array.from({ length: END_HOUR - START_HOUR + 1 }).map((_, i) => (
          <div key={i} className="absolute left-0 right-0 border-t border-dashed border-muted" style={{ top: i * (height / (END_HOUR - START_HOUR)) }} />
        ))}
        <div className="absolute inset-0 pointer-events-none" />
        {events.map((ev) => (<EventBlock key={ev.id} ev={ev} ppm={ppm} onDelete={() => removeEvent(ev.id)} />))}
      </div>
      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-1"><Clock className="h-3 w-3"/>08:00–20:00</div>
        <ResizeBar height={height} setHeight={setHeight} />
      </div>
    </div>
  );
}

function EventBlock({ ev, ppm, onDelete }:{ ev:any, ppm:number, onDelete:()=>void }) {
  const top = (ev.startMin - START_HOUR * 60) * ppm;
  const height = ev.durationMin * ppm;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="absolute left-1 right-1 rounded-xl shadow-md cursor-pointer p-2 text-xs text-white" style={{ top, height, backgroundColor: ev.color }} title={`${ev.title}\n${toDisplayHM(ev.startMin)} – ${toDisplayHM(ev.startMin + ev.durationMin)}`}>
          <div className="font-medium truncate">{ev.title}</div>
          <div className="opacity-90">{toDisplayHM(ev.startMin)} – {toDisplayHM(ev.startMin + ev.durationMin)}</div>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-48">
        <div className="text-sm font-medium mb-1">{ev.title}</div>
        <div className="text-xs text-muted-foreground mb-2">{toDisplayHM(ev.startMin)} – {toDisplayHM(ev.startMin + ev.durationMin)}</div>
        <Button variant="destructive" size="sm" className="w-full" onClick={onDelete}><Trash2 className="h-4 w-4 mr-2"/>Sil</Button>
      </PopoverContent>
    </Popover>
  );
}

function ResizeBar({ height, setHeight }:{ height:number, setHeight:(n:number)=>void }) {
  const [drag, setDrag] = useState(false);
  useEffect(() => {
    function onMove(e: MouseEvent) { if (!drag) return; const delta = (e as MouseEvent).movementY; setHeight(clamp(height + delta, 480, 1200)); }
    function onUp() { setDrag(false); }
    window.addEventListener("mousemove", onMove); window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, [drag, height, setHeight]);
  return <div className="select-none cursor-ns-resize px-2 py-1 border rounded-lg" onMouseDown={() => setDrag(true)} title="Takvim yüksekliğini ayarla">yükseklik: {Math.round(height)}px</div>;
}

function CourseRow({ course, selected, onSelect, onAutoPlace, onRemoveCourse, scheduleText }:{
  course:any, selected:boolean, onSelect:()=>void, onAutoPlace:()=>void, onRemoveCourse:()=>void, scheduleText:string
}) {
  return (
    <div className={`flex items-center justify-between border rounded-xl p-3 ${selected ? "border-primary" : "border-muted"}`}>
      <div>
        <div className="font-medium flex items-center gap-2">{course.id}<Badge variant="secondary">{course.category}</Badge></div>
        <div className="text-sm text-muted-foreground">{course.instructor ?? course.name}</div>
        <div className="text-xs text-muted-foreground mt-1">{scheduleText}</div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="default" size="sm" onClick={onAutoPlace} title="Kataloğun programına göre otomatik yerleştir">Otomatik</Button>
        <Button variant={selected ? "default" : "outline"} size="sm" onClick={onSelect}>{selected ? <Save className="h-4 w-4 mr-2"/> : <Plus className="h-4 w-4 mr-2"/>}{selected ? "Seçildi" : "Seç"}</Button>
        <Button variant="outline" size="sm" onClick={onRemoveCourse} title="Bu dersin tüm bloklarını kaldır">Sil</Button>
      </div>
    </div>
  );
}

function useLocalStorage<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, setValue];
}
