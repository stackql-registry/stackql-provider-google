--- 
title: firewalls
hide_title: false
hide_table_of_contents: false
keywords:
  - firewalls
  - compute
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the firewalls resource in the google compute service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>firewalls</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="firewalls" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.compute.firewalls" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string (uint64)</code></td>
    <td>Output only. [Output Only] The unique identifier for the resource. This identifier is defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply withRFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?`. The first character must be a lowercase letter, and all following characters (except for the last character) must be a dash, lowercase letter, or digit. The last character must be a lowercase letter or digit. (pattern: <code>&#91;a-z&#93;(?:&#91;-a-z0-9&#93;&#123;0,61&#125;&#91;a-z0-9&#93;)?</code>)</td>
</tr>
<tr>
    <td><CopyableCode code="allowed" /></td>
    <td><code>array</code></td>
    <td>The list of ALLOW rules specified by this firewall. Each rule specifies a protocol and port-range tuple that describes a permitted connection.</td>
</tr>
<tr>
    <td><CopyableCode code="creationTimestamp" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Creation timestamp inRFC3339 text format.</td>
</tr>
<tr>
    <td><CopyableCode code="denied" /></td>
    <td><code>array</code></td>
    <td>The list of DENY rules specified by this firewall. Each rule specifies a protocol and port-range tuple that describes a denied connection.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>An optional description of this resource. Provide this field when you create the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="destinationRanges" /></td>
    <td><code>array</code></td>
    <td>If destination ranges are specified, the firewall rule applies only to traffic that has destination IP address in these ranges. These ranges must be expressed inCIDR format. Both IPv4 and IPv6 are supported.</td>
</tr>
<tr>
    <td><CopyableCode code="direction" /></td>
    <td><code>string</code></td>
    <td>Direction of traffic to which this firewall applies, either `INGRESS` or `EGRESS`. The default is `INGRESS`. For `EGRESS` traffic, you cannot specify the sourceTags fields. (EGRESS, INGRESS)</td>
</tr>
<tr>
    <td><CopyableCode code="disabled" /></td>
    <td><code>boolean</code></td>
    <td>Denotes whether the firewall rule is disabled. When set to true, the firewall rule is not enforced and the network behaves as if it did not exist. If this is unspecified, the firewall rule will be enabled.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of the resource. Always compute#firewall for firewall rules. (default: compute#firewall)</td>
</tr>
<tr>
    <td><CopyableCode code="logConfig" /></td>
    <td><code>object</code></td>
    <td>This field denotes the logging options for a particular firewall rule. If logging is enabled, logs will be exported to Cloud Logging. (id: FirewallLogConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="network" /></td>
    <td><code>string</code></td>
    <td>URL of the network resource for this firewall rule. If not specified when creating a firewall rule, the default network is used:  global/networks/default  If you choose to specify this field, you can specify the network as a full  or partial URL. For example, the following are all valid URLs:         -     https://www.googleapis.com/compute/v1/projects/myproject/global/networks/my-network     - projects/myproject/global/networks/my-network     - global/networks/default</td>
</tr>
<tr>
    <td><CopyableCode code="params" /></td>
    <td><code>object</code></td>
    <td>Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload. (id: FirewallParams)</td>
</tr>
<tr>
    <td><CopyableCode code="priority" /></td>
    <td><code>integer (int32)</code></td>
    <td>Priority for this rule. This is an integer between `0` and `65535`, both inclusive. The default value is `1000`. Relative priorities determine which rule takes effect if multiple rules apply. Lower values indicate higher priority. For example, a rule with priority `0` has higher precedence than a rule with priority `1`. DENY rules take precedence over ALLOW rules if they have equal priority. Note that VPC networks have implied rules with a priority of `65535`. To avoid conflicts with the implied rules, use a priority number less than `65535`.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Server-defined URL for the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceRanges" /></td>
    <td><code>array</code></td>
    <td>If source ranges are specified, the firewall rule applies only to traffic that has a source IP address in these ranges. These ranges must be expressed inCIDR format. One or both of sourceRanges and sourceTags may be set. If both fields are set, the rule applies to traffic that has a source IP address within sourceRanges OR a source IP from a resource with a matching tag listed in thesourceTags field. The connection does not need to match both fields for the rule to apply. Both IPv4 and IPv6 are supported.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceServiceAccounts" /></td>
    <td><code>array</code></td>
    <td>If source service accounts are specified, the firewall rules apply only to traffic originating from an instance with a service account in this list. Source service accounts cannot be used to control traffic to an instance's external IP address because service accounts are associated with an instance, not an IP address.sourceRanges can be set at the same time assourceServiceAccounts. If both are set, the firewall applies to traffic that has a source IP address within the sourceRanges OR a source IP that belongs to an instance with service account listed insourceServiceAccount. The connection does not need to match both fields for the firewall to apply.sourceServiceAccounts cannot be used at the same time assourceTags or targetTags.</td>
</tr>
<tr>
    <td><CopyableCode code="sourceTags" /></td>
    <td><code>array</code></td>
    <td>If source tags are specified, the firewall rule applies only to traffic with source IPs that match the primary network interfaces of VM instances that have the tag and are in the same VPC network. Source tags cannot be used to control traffic to an instance's external IP address, it only applies to traffic between instances in the same virtual network. Because tags are associated with instances, not IP addresses. One or both of sourceRanges and sourceTags may be set. If both fields are set, the firewall applies to traffic that has a source IP address within sourceRanges OR a source IP from a resource with a matching tag listed in the sourceTags field. The connection does not need to match both fields for the firewall to apply.</td>
</tr>
<tr>
    <td><CopyableCode code="targetServiceAccounts" /></td>
    <td><code>array</code></td>
    <td>A list of service accounts indicating sets of instances located in the network that may make network connections as specified inallowed[].targetServiceAccounts cannot be used at the same time astargetTags or sourceTags. If neither targetServiceAccounts nor targetTags are specified, the firewall rule applies to all instances on the specified network.</td>
</tr>
<tr>
    <td><CopyableCode code="targetTags" /></td>
    <td><code>array</code></td>
    <td>A list of tags that controls which instances the firewall rule applies to. If targetTags are specified, then the firewall rule applies only to instances in the VPC network that have one of those tags. If no targetTags are specified, the firewall rule applies to all instances on the specified network.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>[Output Only] Unique identifier for the resource; defined by the server.</td>
</tr>
<tr>
    <td><CopyableCode code="items" /></td>
    <td><code>array</code></td>
    <td>A list of Firewall resources.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Type of resource. Always compute#firewallList for lists of firewalls. (default: compute#firewallList)</td>
</tr>
<tr>
    <td><CopyableCode code="nextPageToken" /></td>
    <td><code>string</code></td>
    <td>[Output Only] This token allows you to get the next page of results for list requests. If the number of results is larger thanmaxResults, use the nextPageToken as a value for the query parameter pageToken in the next list request. Subsequent list requests will have their own nextPageToken to continue paging through the results.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. [Output Only] Server-defined URL for this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="warning" /></td>
    <td><code>object</code></td>
    <td>[Output Only] Informational warning message.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-firewall"><code>firewall</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td></td>
    <td>Returns the specified firewall.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-return_partial_success"><code>return_partial_success</code></a></td>
    <td>Retrieves the list of firewall rules available to the specified<br />project.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Creates a firewall rule in the specified project using the data<br />included in the request.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-firewall"><code>firewall</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified firewall rule with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-firewall"><code>firewall</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Updates the specified firewall rule with the data included in the<br />request.<br />Note that all fields will be updated if using PUT, even fields that are not<br />specified. To update individual fields, please use PATCH instead.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-firewall"><code>firewall</code></a>, <a href="#parameter-project"><code>project</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Deletes the specified firewall.</td>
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
<tr id="parameter-firewall">
    <td><CopyableCode code="firewall" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project">
    <td><CopyableCode code="project" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE project = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-return_partial_success">
    <td><CopyableCode code="return_partial_success" /></td>
    <td><code>boolean</code></td>
    <td> (wire: returnPartialSuccess)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns the specified firewall.

```sql
SELECT
id,
name,
allowed,
creationTimestamp,
denied,
description,
destinationRanges,
direction,
disabled,
kind,
logConfig,
network,
params,
priority,
selfLink,
sourceRanges,
sourceServiceAccounts,
sourceTags,
targetServiceAccounts,
targetTags
FROM google.compute.firewalls
WHERE firewall = '{{ firewall }}' -- required
AND project = '{{ project }}' -- required
;
```
</TabItem>
<TabItem value="list">

Retrieves the list of firewall rules available to the specified<br />project.

```sql
SELECT
id,
items,
kind,
nextPageToken,
selfLink,
warning
FROM google.compute.firewalls
WHERE project = '{{ project }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND order_by = '{{ order_by }}'
AND page_token = '{{ page_token }}'
AND return_partial_success = '{{ return_partial_success }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a firewall rule in the specified project using the data<br />included in the request.

```sql
INSERT INTO google.compute.firewalls (
data__allowed,
data__denied,
data__description,
data__destinationRanges,
data__direction,
data__disabled,
data__logConfig,
data__name,
data__network,
data__params,
data__priority,
data__selfLink,
data__sourceRanges,
data__sourceServiceAccounts,
data__sourceTags,
data__targetServiceAccounts,
data__targetTags,
project,
request_id
)
SELECT 
'{{ allowed }}',
'{{ denied }}',
'{{ description }}',
'{{ destinationRanges }}',
'{{ direction }}',
{{ disabled }},
'{{ logConfig }}',
'{{ name }}',
'{{ network }}',
'{{ params }}',
{{ priority }},
'{{ selfLink }}',
'{{ sourceRanges }}',
'{{ sourceServiceAccounts }}',
'{{ sourceTags }}',
'{{ targetServiceAccounts }}',
'{{ targetTags }}',
'{{ project }}',
'{{ request_id }}'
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
- name: firewalls
  props:
    - name: project
      value: "{{ project }}"
      description: Required parameter for the firewalls resource.
    - name: allowed
      description: |
        The list of ALLOW rules specified by this firewall. Each rule specifies a
        protocol and port-range tuple that describes a permitted connection.
      value:
        - IPProtocol: "{{ IPProtocol }}"
          ports: "{{ ports }}"
    - name: denied
      description: |
        The list of DENY rules specified by this firewall. Each rule specifies a
        protocol and port-range tuple that describes a denied connection.
      value:
        - IPProtocol: "{{ IPProtocol }}"
          ports: "{{ ports }}"
    - name: description
      value: "{{ description }}"
      description: |
        An optional description of this resource. Provide this field when you
        create the resource.
    - name: destinationRanges
      value:
        - "{{ destinationRanges }}"
      description: |
        If destination ranges are specified, the firewall rule applies only to
        traffic that has destination IP address in these ranges. These ranges must
        be expressed inCIDR format. Both IPv4 and IPv6 are supported.
    - name: direction
      value: "{{ direction }}"
      description: |
        Direction of traffic to which this firewall applies, either \`INGRESS\` or
        \`EGRESS\`. The default is \`INGRESS\`. For \`EGRESS\` traffic, you cannot
        specify the sourceTags fields.
      valid_values: ['EGRESS', 'INGRESS']
    - name: disabled
      value: {{ disabled }}
      description: |
        Denotes whether the firewall rule is disabled. When set to true, the
        firewall rule is not enforced and the network behaves as if it did not
        exist. If this is unspecified, the firewall rule will be enabled.
    - name: logConfig
      description: |
        This field denotes the logging options for a particular firewall rule. If
        logging is enabled, logs will be exported to Cloud Logging.
      value:
        enable: {{ enable }}
        metadata: "{{ metadata }}"
    - name: name
      value: "{{ name }}"
      description: |
        Name of the resource; provided by the client when the resource is created.
        The name must be 1-63 characters long, and comply withRFC1035.
        Specifically, the name must be 1-63 characters long and match the regular
        expression \`[a-z]([-a-z0-9]*[a-z0-9])?\`. The first character
        must be a lowercase letter, and all following characters (except for the
        last character) must be a dash, lowercase letter, or digit. The last
        character must be a lowercase letter or digit.
    - name: network
      value: "{{ network }}"
      description: |
        URL of the network resource for this firewall rule. If not
        specified when creating a firewall rule, the default network
        is used:
        global/networks/default
        If you choose to specify this field, you can specify the network as a full
        or partial URL. For example, the following are all valid URLs:
        -
        https://www.googleapis.com/compute/v1/projects/myproject/global/networks/my-network
        - projects/myproject/global/networks/my-network
        - global/networks/default
    - name: params
      description: |
        Input only. [Input Only] Additional params passed with the request, but not persisted
        as part of resource payload.
      value:
        resourceManagerTags: "{{ resourceManagerTags }}"
    - name: priority
      value: {{ priority }}
      description: |
        Priority for this rule.
        This is an integer between \`0\` and \`65535\`, both inclusive.
        The default value is \`1000\`.
        Relative priorities determine which rule takes effect if multiple rules
        apply. Lower values indicate higher priority. For example, a rule with
        priority \`0\` has higher precedence than a rule with priority \`1\`.
        DENY rules take precedence over ALLOW rules if they have equal priority.
        Note that VPC networks have implied
        rules with a priority of \`65535\`. To avoid conflicts with the implied
        rules, use a priority number less than \`65535\`.
    - name: selfLink
      value: "{{ selfLink }}"
      description: |
        [Output Only] Server-defined URL for the resource.
    - name: sourceRanges
      value:
        - "{{ sourceRanges }}"
      description: |
        If source ranges are specified, the firewall rule applies only to traffic
        that has a source IP address in these ranges. These ranges must be
        expressed inCIDR format. One or both of sourceRanges
        and sourceTags may be set.
        If both fields are set, the rule applies to traffic that has a
        source IP address within sourceRanges OR a source IP
        from a resource with a matching tag listed in thesourceTags field. The connection does not need to match
        both fields for the rule to
        apply. Both IPv4 and IPv6 are supported.
    - name: sourceServiceAccounts
      value:
        - "{{ sourceServiceAccounts }}"
      description: |
        If source service accounts are specified, the firewall rules apply only to
        traffic originating from an instance with a service account in this list.
        Source service accounts cannot be used to control traffic to an instance's
        external IP address because service accounts are associated with an
        instance, not an IP address.sourceRanges can be set at the same time assourceServiceAccounts.
        If both are set, the firewall applies to traffic that
        has a source IP address within the sourceRanges OR a source
        IP that belongs to an instance with service account listed insourceServiceAccount. The connection does not need to match
        both fields for the firewall to apply.sourceServiceAccounts cannot be used at the same time assourceTags or targetTags.
    - name: sourceTags
      value:
        - "{{ sourceTags }}"
      description: |
        If source tags are specified, the firewall rule applies only to traffic
        with source IPs that match the primary network interfaces of VM instances
        that have the tag and are in the same VPC network.
        Source tags cannot be used to control traffic to an instance's external IP
        address, it only applies to traffic between instances in the same virtual
        network. Because tags are associated with instances, not IP addresses.
        One or both of sourceRanges and sourceTags may be
        set. If both fields are set, the firewall applies to traffic that has a
        source IP address within sourceRanges OR a source IP from a
        resource with a matching tag listed in the sourceTags
        field. The connection does not need to match both fields for the
        firewall to apply.
    - name: targetServiceAccounts
      value:
        - "{{ targetServiceAccounts }}"
      description: |
        A list of service accounts indicating sets of instances located in the
        network that may make network connections as specified inallowed[].targetServiceAccounts cannot be used at the same time astargetTags or sourceTags.
        If neither targetServiceAccounts nor targetTags
        are specified, the firewall rule applies to all instances on the specified
        network.
    - name: targetTags
      value:
        - "{{ targetTags }}"
      description: |
        A list of tags that controls which instances the firewall rule
        applies to. If targetTags are specified, then the firewall
        rule applies only to instances in the VPC network that have one of those
        tags. If no targetTags are specified, the firewall rule
        applies to all instances on the specified network.
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the specified firewall rule with the data included in the<br />request. This method supportsPATCH<br />semantics and uses theJSON merge<br />patch format and processing rules.

```sql
UPDATE google.compute.firewalls
SET 
data__allowed = '{{ allowed }}',
data__denied = '{{ denied }}',
data__description = '{{ description }}',
data__destinationRanges = '{{ destinationRanges }}',
data__direction = '{{ direction }}',
data__disabled = {{ disabled }},
data__logConfig = '{{ logConfig }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__params = '{{ params }}',
data__priority = {{ priority }},
data__selfLink = '{{ selfLink }}',
data__sourceRanges = '{{ sourceRanges }}',
data__sourceServiceAccounts = '{{ sourceServiceAccounts }}',
data__sourceTags = '{{ sourceTags }}',
data__targetServiceAccounts = '{{ targetServiceAccounts }}',
data__targetTags = '{{ targetTags }}'
WHERE 
firewall = '{{ firewall }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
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
zone;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates the specified firewall rule with the data included in the<br />request.<br />Note that all fields will be updated if using PUT, even fields that are not<br />specified. To update individual fields, please use PATCH instead.

```sql
REPLACE google.compute.firewalls
SET 
data__allowed = '{{ allowed }}',
data__denied = '{{ denied }}',
data__description = '{{ description }}',
data__destinationRanges = '{{ destinationRanges }}',
data__direction = '{{ direction }}',
data__disabled = {{ disabled }},
data__logConfig = '{{ logConfig }}',
data__name = '{{ name }}',
data__network = '{{ network }}',
data__params = '{{ params }}',
data__priority = {{ priority }},
data__selfLink = '{{ selfLink }}',
data__sourceRanges = '{{ sourceRanges }}',
data__sourceServiceAccounts = '{{ sourceServiceAccounts }}',
data__sourceTags = '{{ sourceTags }}',
data__targetServiceAccounts = '{{ targetServiceAccounts }}',
data__targetTags = '{{ targetTags }}'
WHERE 
firewall = '{{ firewall }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id}}'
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
zone;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes the specified firewall.

```sql
DELETE FROM google.compute.firewalls
WHERE firewall = '{{ firewall }}' --required
AND project = '{{ project }}' --required
AND request_id = '{{ request_id }}'
;
```
</TabItem>
</Tabs>
