(function()
{
	var el = wp.element.createElement,
		registerBlockType = wp.blocks.registerBlockType,
		SelectControl = wp.components.SelectControl,
		TextControl = wp.components.TextControl,
		PanelBody = wp.components.PanelBody,
		InspectorControls = wp.blockEditor.InspectorControls;

	registerBlockType('mf/bankidlogin',
	{
		title: script_bankid_block_wp.block_title,
		description: script_bankid_block_wp.block_description,
		icon: 'lock',
		category: 'widgets',
		'attributes':
		{
			'align':
			{
				'type': 'string',
				'default': ''
			},
			'bankid_return_url':
			{
				'type': 'string',
				'default': ''
			},
			'bankid_return_ssn':
			{
				'type': 'string',
				'default': 'yes'
			}
		},
		'supports':
		{
			'html': false,
			'multiple': false,
			'align': true,
			'spacing':
			{
				'margin': true,
				'padding': true,
				'blockGap': true
			},
			'color':
			{
				'background': true,
				'gradients': false,
				'text': true
			},
			'defaultStylePicker': true,
			'typography':
			{
				'fontSize': true,
				'lineHeight': true
			},
			"__experimentalBorder":
			{
				"radius": true
			}
		},
		edit: function(props)
		{
			return el(
				'div',
				{className: 'wp_mf_block_container'},
				[
					el(
						InspectorControls,
						{key: 'inspector'},
						el(
							PanelBody,
							{title: script_bankid_block_wp.block_title, initialOpen: true},
							el(
								TextControl,
								{
									label: script_bankid_block_wp.bankid_return_url_label,
									type: 'url',
									value: props.attributes.bankid_return_url,
									onChange: function(value)
									{
										props.setAttributes({bankid_return_url: value});
									}
								}
							),
							el(
								SelectControl,
								{
									label: script_bankid_block_wp.bankid_return_ssn_label,
									value: props.attributes.bankid_return_ssn,
									options: convert_php_array_to_block_js(script_bankid_block_wp.yes_no_for_select),
									onChange: function(value)
									{
										props.setAttributes({bankid_return_ssn: value});
									}
								}
							)
						)
					),
					el(
						'strong',
						{className: props.className},
						script_bankid_block_wp.block_title
					)
				]
			);
		},
		save: function()
		{
			return null;
		}
	});

	registerBlockType('mf/bankidsign',
	{
		title: script_bankid_block_wp.block_title_sign,
		description: script_bankid_block_wp.block_description_sign,
		icon: 'lock',
		category: 'widgets',
		'attributes':
		{
			'align':
			{
				'type': 'string',
				'default': ''
			},
			'bankid_return_url':
			{
				'type': 'string',
				'default': ''
			}
		},
		'supports':
		{
			'html': false,
			'multiple': false,
			'align': true,
			'spacing':
			{
				'margin': true,
				'padding': true,
				'blockGap': true
			},
			'color':
			{
				'background': true,
				'gradients': false,
				'text': true
			},
			'defaultStylePicker': true,
			'typography':
			{
				'fontSize': true,
				'lineHeight': true
			},
			"__experimentalBorder":
			{
				"radius": true
			}
		},
		edit: function(props)
		{
			return el(
				'div',
				{className: 'wp_mf_block_container'},
				[
					el(
						InspectorControls,
						{key: 'inspector'},
						el(
							PanelBody,
							{title: script_bankid_block_wp.block_title_sign, initialOpen: true},
							el(
								TextControl,
								{
									label: script_bankid_block_wp.bankid_return_url_label,
									type: 'url',
									value: props.attributes.bankid_return_url,
									onChange: function(value)
									{
										props.setAttributes({bankid_return_url: value});
									}
								}
							)
						)
					),
					el(
						'strong',
						{className: props.className},
						script_bankid_block_wp.block_title_sign
					)
				]
			);
		},
		save: function()
		{
			return null;
		}
	});
})();