--- 
title: security_policies_rule
hide_title: false
hide_table_of_contents: false
keywords:
  - security_policies_rule
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the security_policies_rule resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>security_policies_rule</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="security_policies_rule" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.security_policies_rule" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="region_security_policies_get_rule"
    values={[
        { label: 'region_security_policies_get_rule', value: 'region_security_policies_get_rule' },
        { label: 'get_rule', value: 'get_rule' }
    ]}
>
<TabItem value="region_security_policies_get_rule">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>The Action to perform when the rule is matched. The following are the valid actions:        - allow: allow access to target.    - deny(STATUS): deny access to target, returns the    HTTP response code specified. Valid values for `STATUS`    are 403, 404, and 502.    - rate_based_ban: limit client traffic to the configured    threshold and ban the client if the traffic exceeds the threshold.    Configure parameters for this action in RateLimitOptions. Requires    rate_limit_options to be set.    - redirect: redirect to a different target. This can    either be an internal reCAPTCHA redirect, or an external URL-based    redirect via a 302 response. Parameters for this action can be configured    via redirectOptions. This action is only supported in Global Security    Policies of type CLOUD_ARMOR.    - throttle: limit    client traffic to the configured threshold. Configure parameters for this    action in rateLimitOptions. Requires rate_limit_options to be set for    this.    - fairshare (preview only): when traffic reaches the    threshold limit, requests from the clients matching this rule begin to be    rate-limited using the Fair Share algorithm. This action is only allowed    in security policies of type `CLOUD_ARMOR_INTERNAL_SERVICE`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="headerAction" /></td>
    <td><code>object</code></td>
    <td>Optional, additional actions that are performed on headers. This field is only supported in Global Security Policies of type CLOUD_ARMOR. (id: SecurityPolicyRuleHttpHeaderAction)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output only] Type of the resource. Alwayscompute#securityPolicyRule for security policy rules (default: compute#securityPolicyRule)</td>
</tr>
<tr>
    <td><CopyableCode code="match" /></td>
    <td><code>object</code></td>
    <td>A match condition that incoming traffic is evaluated against. If it evaluates to true, the corresponding 'action' is enforced. (id: SecurityPolicyRuleMatcher)</td>
</tr>
<tr>
    <td><CopyableCode code="networkMatch" /></td>
    <td><code>object</code></td>
    <td>A match condition that incoming packets are evaluated against for CLOUD_ARMOR_NETWORK security policies. If it matches, the corresponding 'action' is enforced.  The match criteria for a rule consists of built-in match fields (like 'srcIpRanges') and potentially multiple user-defined match fields ('userDefinedFields').  Field values may be extracted directly from the packet or derived from it (e.g. 'srcRegionCodes'). Some fields may not be present in every packet (e.g. 'srcPorts'). A user-defined field is only present if the base header is found in the packet and the entire field is in bounds.  Each match field may specify which values can match it, listing one or more ranges, prefixes, or exact values that are considered a match for the field. A field value must be present in order to match a specified match field. If no match values are specified for a match field, then any field value is considered to match it, and it's not required to be present. For strings specifying '*' is also equivalent to match all.  For a packet to match a rule, all specified match fields must match the corresponding field values derived from the packet.  Example:  networkMatch:   srcIpRanges:   - "192.0.2.0/24"   - "198.51.100.0/24"   userDefinedFields:   - name: "ipv4_fragment_offset"     values:     - "1-0x1fff"  The above match condition matches packets with a source IP in 192.0.2.0/24 or 198.51.100.0/24 and a user-defined field named "ipv4_fragment_offset" with a value between 1 and 0x1fff inclusive. (id: SecurityPolicyRuleNetworkMatcher)</td>
</tr>
<tr>
    <td><CopyableCode code="preconfiguredWafConfig" /></td>
    <td><code>object</code></td>
    <td>Preconfigured WAF configuration to be applied for the rule. If the rule does not evaluate preconfigured WAF rules, i.e., if evaluatePreconfiguredWaf() is not used, this field will have no effect. (id: SecurityPolicyRulePreconfiguredWafConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="preview" /></td>
    <td><code>boolean</code></td>
    <td>If set to true, the specified action is not enforced.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td>An integer indicating the priority of a rule in the list. The priority must be a positive value between 0 and 2147483647. Rules are evaluated from highest to lowest priority where 0 is the highest priority and 2147483647 is the lowest priority.</td>
</tr>
<tr>
    <td><CopyableCode code="rateLimitOptions" /></td>
    <td><code>object</code></td>
    <td>Must be specified if the action is "rate_based_ban" or "throttle" or "fairshare". Cannot be specified for any other actions. (id: SecurityPolicyRuleRateLimitOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="redirectOptions" /></td>
    <td><code>object</code></td>
    <td>Parameters defining the redirect action. Cannot be specified for any other actions. This field is only supported in Global Security Policies of type CLOUD_ARMOR. (id: SecurityPolicyRuleRedirectOptions)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get_rule">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="action" /></td>
    <td><code>string</code></td>
    <td>The Action to perform when the rule is matched. The following are the valid actions:        - allow: allow access to target.    - deny(STATUS): deny access to target, returns the    HTTP response code specified. Valid values for `STATUS`    are 403, 404, and 502.    - rate_based_ban: limit client traffic to the configured    threshold and ban the client if the traffic exceeds the threshold.    Configure parameters for this action in RateLimitOptions. Requires    rate_limit_options to be set.    - redirect: redirect to a different target. This can    either be an internal reCAPTCHA redirect, or an external URL-based    redirect via a 302 response. Parameters for this action can be configured    via redirectOptions. This action is only supported in Global Security    Policies of type CLOUD_ARMOR.    - throttle: limit    client traffic to the configured threshold. Configure parameters for this    action in rateLimitOptions. Requires rate_limit_options to be set for    this.    - fairshare (preview only): when traffic reaches the    threshold limit, requests from the clients matching this rule begin to be    rate-limited using the Fair Share algorithm. This action is only allowed    in security policies of type `CLOUD_ARMOR_INTERNAL_SERVICE`.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this property when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="headerAction" /></td>
    <td><code>object</code></td>
    <td>Optional, additional actions that are performed on headers. This field is only supported in Global Security Policies of type CLOUD_ARMOR. (id: SecurityPolicyRuleHttpHeaderAction)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output only] Type of the resource. Alwayscompute#securityPolicyRule for security policy rules (default: compute#securityPolicyRule)</td>
</tr>
<tr>
    <td><CopyableCode code="match" /></td>
    <td><code>object</code></td>
    <td>A match condition that incoming traffic is evaluated against. If it evaluates to true, the corresponding 'action' is enforced. (id: SecurityPolicyRuleMatcher)</td>
</tr>
<tr>
    <td><CopyableCode code="networkMatch" /></td>
    <td><code>object</code></td>
    <td>A match condition that incoming packets are evaluated against for CLOUD_ARMOR_NETWORK security policies. If it matches, the corresponding 'action' is enforced.  The match criteria for a rule consists of built-in match fields (like 'srcIpRanges') and potentially multiple user-defined match fields ('userDefinedFields').  Field values may be extracted directly from the packet or derived from it (e.g. 'srcRegionCodes'). Some fields may not be present in every packet (e.g. 'srcPorts'). A user-defined field is only present if the base header is found in the packet and the entire field is in bounds.  Each match field may specify which values can match it, listing one or more ranges, prefixes, or exact values that are considered a match for the field. A field value must be present in order to match a specified match field. If no match values are specified for a match field, then any field value is considered to match it, and it's not required to be present. For strings specifying '*' is also equivalent to match all.  For a packet to match a rule, all specified match fields must match the corresponding field values derived from the packet.  Example:  networkMatch:   srcIpRanges:   - "192.0.2.0/24"   - "198.51.100.0/24"   userDefinedFields:   - name: "ipv4_fragment_offset"     values:     - "1-0x1fff"  The above match condition matches packets with a source IP in 192.0.2.0/24 or 198.51.100.0/24 and a user-defined field named "ipv4_fragment_offset" with a value between 1 and 0x1fff inclusive. (id: SecurityPolicyRuleNetworkMatcher)</td>
</tr>
<tr>
    <td><CopyableCode code="preconfiguredWafConfig" /></td>
    <td><code>object</code></td>
    <td>Preconfigured WAF configuration to be applied for the rule. If the rule does not evaluate preconfigured WAF rules, i.e., if evaluatePreconfiguredWaf() is not used, this field will have no effect. (id: SecurityPolicyRulePreconfiguredWafConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="preview" /></td>
    <td><code>boolean</code></td>
    <td>If set to true, the specified action is not enforced.</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td>An integer indicating the priority of a rule in the list. The priority must be a positive value between 0 and 2147483647. Rules are evaluated from highest to lowest priority where 0 is the highest priority and 2147483647 is the lowest priority.</td>
</tr>
<tr>
    <td><CopyableCode code="rateLimitOptions" /></td>
    <td><code>object</code></td>
    <td>Must be specified if the action is "rate_based_ban" or "throttle" or "fairshare". Cannot be specified for any other actions. (id: SecurityPolicyRuleRateLimitOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="redirectOptions" /></td>
    <td><code>object</code></td>
    <td>Parameters defining the redirect action. Cannot be specified for any other actions. This field is only supported in Global Security Policies of type CLOUD_ARMOR. (id: SecurityPolicyRuleRedirectOptions)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#region_security_policies_get_rule"><CopyableCode code="region_security_policies_get_rule" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-security_policy"><code>security_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-priority"><code>priority</code></a></td>
    <td>Gets a rule at the specified priority.</td>
</tr>
<tr>
    <td><a href="#get_rule"><CopyableCode code="get_rule" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-security_policy"><code>security_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-priority"><code>priority</code></a></td>
    <td>Gets a rule at the specified priority.</td>
</tr>
<tr>
    <td><a href="#region_security_policies_add_rule"><CopyableCode code="region_security_policies_add_rule" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-security_policy"><code>security_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Inserts a rule into a security policy.</td>
</tr>
<tr>
    <td><a href="#add_rule"><CopyableCode code="add_rule" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-security_policy"><code>security_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Inserts a rule into a security policy.</td>
</tr>
<tr>
    <td><a href="#region_security_policies_remove_rule"><CopyableCode code="region_security_policies_remove_rule" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-region"><code>region</code></a>, <a href="#parameter-security_policy"><code>security_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-priority"><code>priority</code></a></td>
    <td>Deletes a rule at the specified priority.</td>
</tr>
<tr>
    <td><a href="#remove_rule"><CopyableCode code="remove_rule" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-security_policy"><code>security_policy</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-priority"><code>priority</code></a></td>
    <td>Deletes a rule at the specified priority.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-region">
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-security_policy">
    <td><CopyableCode code="security_policy" /></td>
    <td><code>string</code></td>
    <td> (wire: securityPolicy)</td>
</tr>
<tr id="parameter-priority">
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="region_security_policies_get_rule"
    values={[
        { label: 'region_security_policies_get_rule', value: 'region_security_policies_get_rule' },
        { label: 'get_rule', value: 'get_rule' }
    ]}
>
<TabItem value="region_security_policies_get_rule">

Gets a rule at the specified priority.

```sql
SELECT
action,
description,
headerAction,
kind,
match,
networkMatch,
preconfiguredWafConfig,
preview,
priority,
rateLimitOptions,
redirectOptions
FROM google.compute.security_policies_rule
WHERE region = '{{ region }}' -- required
AND security_policy = '{{ security_policy }}' -- required
AND project = '{{ project }}' -- required
AND priority = '{{ priority }}'
;
```
</TabItem>
<TabItem value="get_rule">

Gets a rule at the specified priority.

```sql
SELECT
action,
description,
headerAction,
kind,
match,
networkMatch,
preconfiguredWafConfig,
preview,
priority,
rateLimitOptions,
redirectOptions
FROM google.compute.security_policies_rule
WHERE security_policy = '{{ security_policy }}' -- required
AND project = '{{ project }}' -- required
AND priority = '{{ priority }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="region_security_policies_add_rule"
    values={[
        { label: 'region_security_policies_add_rule', value: 'region_security_policies_add_rule' },
        { label: 'add_rule', value: 'add_rule' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="region_security_policies_add_rule">

Inserts a rule into a security policy.

```sql
INSERT INTO google.compute.security_policies_rule (
data__action,
data__description,
data__headerAction,
data__match,
data__networkMatch,
data__preconfiguredWafConfig,
data__preview,
data__priority,
data__rateLimitOptions,
data__redirectOptions,
region,
security_policy,
project,
validate_only
)
SELECT 
'{{ action }}',
'{{ description }}',
'{{ headerAction }}',
'{{ match }}',
'{{ networkMatch }}',
'{{ preconfiguredWafConfig }}',
{{ preview }},
{{ priority }},
'{{ rateLimitOptions }}',
'{{ redirectOptions }}',
'{{ region }}',
'{{ security_policy }}',
'{{ project }}',
'{{ validate_only }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="add_rule">

Inserts a rule into a security policy.

```sql
INSERT INTO google.compute.security_policies_rule (
data__action,
data__description,
data__headerAction,
data__match,
data__networkMatch,
data__preconfiguredWafConfig,
data__preview,
data__priority,
data__rateLimitOptions,
data__redirectOptions,
security_policy,
project,
validate_only
)
SELECT 
'{{ action }}',
'{{ description }}',
'{{ headerAction }}',
'{{ match }}',
'{{ networkMatch }}',
'{{ preconfiguredWafConfig }}',
{{ preview }},
{{ priority }},
'{{ rateLimitOptions }}',
'{{ redirectOptions }}',
'{{ security_policy }}',
'{{ project }}',
'{{ validate_only }}'
RETURNING
id,
name,
clientOperationId,
creationTimestamp,
description,
endTime,
error,
getHealthOperationMetadata,
getVersionOperationMetadata,
httpErrorMessage,
httpErrorStatusCode,
insertTime,
instancesBulkInsertOperationMetadata,
kind,
operationGroupId,
operationType,
progress,
region,
selfLink,
setCommonInstanceMetadataOperationMetadata,
startTime,
status,
statusMessage,
targetId,
targetLink,
user,
warnings,
zone
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: security_policies_rule
  props:
    - name: region
      value: "{{ region }}"
      description: Required parameter for the security_policies_rule resource.
    - name: security_policy
      value: "{{ security_policy }}"
      description: Required parameter for the security_policies_rule resource.
    - name: project
      value: "{{ project }}"
      description: Required parameter for the security_policies_rule resource.
    - name: action
      value: "{{ action }}"
      description: |
        The Action to perform when the rule is matched.
        The following are the valid actions:
        - allow: allow access to target.
        - deny(STATUS): deny access to target, returns the
        HTTP response code specified. Valid values for \`STATUS\`
        are 403, 404, and 502.
        - rate_based_ban: limit client traffic to the configured
        threshold and ban the client if the traffic exceeds the threshold.
        Configure parameters for this action in RateLimitOptions. Requires
        rate_limit_options to be set.
        - redirect: redirect to a different target. This can
        either be an internal reCAPTCHA redirect, or an external URL-based
        redirect via a 302 response. Parameters for this action can be configured
        via redirectOptions. This action is only supported in Global Security
        Policies of type CLOUD_ARMOR.
        - throttle: limit
        client traffic to the configured threshold. Configure parameters for this
        action in rateLimitOptions. Requires rate_limit_options to be set for
        this.
        - fairshare (preview only): when traffic reaches the
        threshold limit, requests from the clients matching this rule begin to be
        rate-limited using the Fair Share algorithm. This action is only allowed
        in security policies of type \`CLOUD_ARMOR_INTERNAL_SERVICE\`.
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this property when you
        create the resource.
    - name: headerAction
      description: |
        Optional, additional actions that are performed on headers.
        This field is only supported in Global Security Policies of type
        CLOUD_ARMOR.
      value:
        requestHeadersToAdds:
          - headerName: "{{ headerName }}"
            headerValue: "{{ headerValue }}"
    - name: match
      description: |
        A match condition that incoming traffic is evaluated against.
        If it evaluates to true, the corresponding 'action' is enforced.
      value:
        config:
          srcIpRanges:
            - "{{ srcIpRanges }}"
        expr:
          description: "{{ description }}"
          expression: "{{ expression }}"
          location: "{{ location }}"
          title: "{{ title }}"
        exprOptions:
          recaptchaOptions:
            actionTokenSiteKeys:
              - "{{ actionTokenSiteKeys }}"
            sessionTokenSiteKeys:
              - "{{ sessionTokenSiteKeys }}"
        versionedExpr: "{{ versionedExpr }}"
    - name: networkMatch
      description: |
        A match condition that incoming packets are evaluated against for
        CLOUD_ARMOR_NETWORK security policies. If it matches, the corresponding
        'action' is enforced.
        The match criteria for a rule consists of built-in match fields (like
        'srcIpRanges') and potentially multiple user-defined match fields
        ('userDefinedFields').
        Field values may be extracted directly from the packet or derived from it
        (e.g. 'srcRegionCodes'). Some fields may not be present in every packet
        (e.g. 'srcPorts'). A user-defined field is only present if the base
        header is found in the packet and the entire field is in bounds.
        Each match field may specify which values can match it, listing one or
        more ranges, prefixes, or exact values that are considered a match for
        the field. A field value must be present in order to match a specified
        match field. If no match values are specified for a match field, then any
        field value is considered to match it, and it's not required to be
        present. For strings specifying '*' is also equivalent to match all.
        For a packet to match a rule, all specified match fields must match the
        corresponding field values derived from the packet.
        Example:
        networkMatch:
        srcIpRanges:
        - "192.0.2.0/24"
        - "198.51.100.0/24"
        userDefinedFields:
        - name: "ipv4_fragment_offset"
        values:
        - "1-0x1fff"
        The above match condition matches packets with a source IP in
        192.0.2.0/24 or 198.51.100.0/24 and a user-defined field named
        "ipv4_fragment_offset" with a value between 1 and 0x1fff inclusive.
      value:
        destIpRanges:
          - "{{ destIpRanges }}"
        destPorts:
          - "{{ destPorts }}"
        ipProtocols:
          - "{{ ipProtocols }}"
        srcAsns:
          - {{ srcAsns }}
        srcIpRanges:
          - "{{ srcIpRanges }}"
        srcPorts:
          - "{{ srcPorts }}"
        srcRegionCodes:
          - "{{ srcRegionCodes }}"
        userDefinedFields:
          - name: "{{ name }}"
            values: "{{ values }}"
    - name: preconfiguredWafConfig
      description: |
        Preconfigured WAF configuration to be applied for the rule. If the rule
        does not evaluate preconfigured WAF rules, i.e., if
        evaluatePreconfiguredWaf() is not used, this field will have no effect.
      value:
        exclusions:
          - requestBodiesToExclude: "{{ requestBodiesToExclude }}"
            requestCookiesToExclude: "{{ requestCookiesToExclude }}"
            requestHeadersToExclude: "{{ requestHeadersToExclude }}"
            requestQueryParamsToExclude: "{{ requestQueryParamsToExclude }}"
            requestUrisToExclude: "{{ requestUrisToExclude }}"
            targetRuleIds: "{{ targetRuleIds }}"
            targetRuleSet: "{{ targetRuleSet }}"
    - name: preview
      value: {{ preview }}
      description: |
        If set to true, the specified action is not enforced.
    - name: priority
      value: {{ priority }}
      description: |
        An integer indicating the priority of a rule in the list. The priority
        must be a positive value between 0 and 2147483647.
        Rules are evaluated from highest to lowest priority where 0 is the
        highest priority and 2147483647 is the lowest priority.
    - name: rateLimitOptions
      description: |
        Must be specified if the action is "rate_based_ban" or "throttle" or
        "fairshare". Cannot be specified for any other actions.
      value:
        banDurationSec: {{ banDurationSec }}
        banThreshold:
          count: {{ count }}
          intervalSec: {{ intervalSec }}
        conformAction: "{{ conformAction }}"
        enforceOnKey: "{{ enforceOnKey }}"
        enforceOnKeyConfigs:
          - enforceOnKeyName: "{{ enforceOnKeyName }}"
            enforceOnKeyType: "{{ enforceOnKeyType }}"
        enforceOnKeyName: "{{ enforceOnKeyName }}"
        exceedAction: "{{ exceedAction }}"
        exceedRedirectOptions:
          target: "{{ target }}"
          type: "{{ type }}"
        rateLimitThreshold:
          count: {{ count }}
          intervalSec: {{ intervalSec }}
    - name: redirectOptions
      description: |
        Parameters defining the redirect action. Cannot be specified for any
        other actions.
        This field is only supported in Global Security Policies of type
        CLOUD_ARMOR.
      value:
        target: "{{ target }}"
        type: "{{ type }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="region_security_policies_remove_rule"
    values={[
        { label: 'region_security_policies_remove_rule', value: 'region_security_policies_remove_rule' },
        { label: 'remove_rule', value: 'remove_rule' }
    ]}
>
<TabItem value="region_security_policies_remove_rule">

Deletes a rule at the specified priority.

```sql
DELETE FROM google.compute.security_policies_rule
WHERE region = '{{ region }}' --required
AND security_policy = '{{ security_policy }}' --required
AND project = '{{ project }}' --required
AND priority = '{{ priority }}'
;
```
</TabItem>
<TabItem value="remove_rule">

Deletes a rule at the specified priority.

```sql
DELETE FROM google.compute.security_policies_rule
WHERE security_policy = '{{ security_policy }}' --required
AND project = '{{ project }}' --required
AND priority = '{{ priority }}'
;
```
</TabItem>
</Tabs>
