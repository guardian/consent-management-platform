export const JURISDICTIONS = {
	TCFV2_ROW: "tcfv2_row",
	TCFV2CORP_GB: "tcfv2_corp_gb",
	TCFV2CORP_EU: "tcfv2_corp_eu",
	USNAT_CIPA: "usnat_cipa",
	USNAT_NO_CIPA: "usnat_no_cipa",
	AUS: "aus",
};

export const BANNERS = {
	TCFV2_ACCEPT_ALL_REJECT_ALL: "TCFV2_ACCEPT_ALL_REJECT_ALL",
	TCFV2_ACCEPT_ALL_REJECT_SUBSCRIBE_SIGNED_IN:
		"TCFV2_ACCEPT_ALL_REJECT_SUBSCRIBE_SIGNED_IN",
	TCFV2_ACCEPT_ALL_REJECT_SUBSCRIBE_SIGNED_OUT:
		"TCFV2_ACCEPT_ALL_REJECT_SUBSCRIBE_SIGNED_OUT",
	USNAT_CIPA_DNS: "USNAT_CIPA",
	USNAT_NO_CIPA: "USNAT_NO_CIPA",
	AUS_CONTINUE: "AUS_CONTINUE",
};

export const STAGES = {
	PROD: "prod",
	CODE: "code",
	LOCAL: "local",
};

export const AWS_REGIONS = {
	EU_WEST_1: "eu-west-1", // Ireland
	EU_WEST_2: "eu-west-2", // London
	US_WEST_1: "us-west-1", // N. California
	US_EAST_1: "us-east-1", // Ohio
	CA_CENTRAL_1: "ca-central-1", // Canada
	AP_SOUTHEAST_2: "ap-southeast-2", // Sydney
};

export const CURRENCY_SYMBOLS = {
	GBP: "£",
	EUR: "€",
};

export const ELEMENT_ID = {
	TCFV2_FIRST_LAYER_ACCEPT_ALL:
		"div.message-component.message-row > button.sp_choice_type_11",
	TCFV2_FIRST_LAYER_REJECT_ALL:
		"div.message-component.message-row > button.sp_choice_type_13",
	TCFV2_CORP_GB_FIRST_LAYER_REJECT_SUBSCRIBE:
		"div.message-component.gu-cta-row-flex > button.sp_choice_type_9",
	TCFV2_FIRST_LAYER_MANAGE_COOKIES:
		"div.message-component.message-row > button.sp_choice_type_12",
	AUS_FIRST_LAYER_PRIVACY_SETTINGS: 'a[aria-label="Privacy settings"]',
	TOP_ADVERT: ".ad-slot--top-above-nav .ad-slot__content",
	CMP_CONTAINER: 'iframe[id*="sp_message_iframe"]',
	CMP_ACTIONS_ROW: ".gu-actions-row",
	CMP_CONTENT: ".gu-content",
	TCFV2_SECOND_LAYER_SAVE_AND_EXIT: "button.sp_choice_type_SAVE_AND_EXIT",
	TCFV2_SECOND_LAYER_HEADLINE: "p.gu-privacy-headline",
	SECOND_LAYER_TITLE: "SP Consent Message",
	TCFV2_SECOND_LAYER_SRC: "message_id=106842",
	AUS_SECOND_LAYER_SRC: "message_id=1349649",
	CCPA_DO_NOT_SELL_BUTTON: "div.message-component > button.sp_choice_type_13",
	US_CONTINUE: "div.message-component > button.sp_choice_type_11",
	TCFV2_SECOND_LAYER_REJECT_ALL: "button.sp_choice_type_REJECT_ALL",
	TCFV2_SECOND_LAYER_ACCEPT_ALL: "button.sp_choice_type_ACCEPT_ALL",
	AUS_CONTINUE: "button.sp_choice_type_11",
	AUS_SECOND_LAYER_SAVE_AND_EXIT: "button.sp_choice_type_SE",
	AUS_SECOND_LAYER_CANCEL: "button.sp_choice_type_2",
	AMP_CMP_CONTAINER: ".i-amphtml-consent-ui-fill",
};

export const BannerInteractions = {
	ACCEPT_ALL: "accept_all",
	REJECT_AND_SUBSCRIBE: "reject_and_subscribe",
	REJECT_ALL: "reject_all",
	MANAGE_COOKIES: "manage_cookies",
	DO_NOT_SELL: "do_not_sell",
	CONTINUE: "continue",
};
