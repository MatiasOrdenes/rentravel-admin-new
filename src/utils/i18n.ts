import i18next from 'i18next';
import {initReactI18next} from 'react-i18next'

import common from "@/locales/common.json"
import default_es from "@/locales/es/default.json"
import default_en from "@/locales/es/default.json"

import authentication_es from "@/locales/es/authentication.json"
import authentication_en from "@/locales/en/authentication.json"

import entities_es from "@/locales/es/entities.json"
import entities_en from "@/locales/en/entities.json"

import components_es from "@/locales/es/components.json"
import components_en from "@/locales/en/components.json"

import external_es from "@/locales/es/external.json"
import external_en from "@/locales/en/external.json"

const defaultNS : string  = 'default';
i18next.use(initReactI18next).init({
    lng: localStorage.getItem('lang') ?? 'es',
    fallbackLng: 'es',
    debug: false,
    resources : {
        en : {
            common :  common,
            default : default_en,
            authentication : authentication_en,
            entities : entities_en,
            components : components_en,
            external : external_en,
        },
        es : {
            common : common,
            default : default_es,
            authentication : authentication_es,
            entities : entities_es,
            components : components_es,
            external : external_es,
        }
    },
    defaultNS
});
